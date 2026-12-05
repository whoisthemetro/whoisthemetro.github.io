/* ============================================================
   THE METRO — voice

   TWO transports, one mic, one set of ears.

   THE LIVE LINE is WebRTC. You publish your mic ONCE to Cloudflare's
   SFU (the same one the venue screen-share rides) and everyone in the
   room pulls it from the edge: Opus over UDP, a real jitter buffer,
   ~150-250 ms mouth to ear. This is what a conversation needs.

   THE WALKIE is what there was before, and it is still here as the
   fallback: the mic recorded in 600 ms self-contained chunks, shipped
   base64 over the presence socket and chained on the audio clock. It
   can never be better than about a second behind — 600 ms of recording
   before the first byte leaves, on a TCP socket shared with poses and
   game state, and a playhead that only ever slips later — which is
   what "we talk and they hear it seconds later" was. It stays because
   it needs nothing but the socket: local mode, an SFU that is down, a
   network that will not pass WebRTC at all.

   A speaker uses exactly one of them at a time (the walkie covers the
   second or two the line takes to come up, then stops), and a listener
   who has someone's line ignores their chunks.

   In the arena every incoming voice goes through the squawk box: tight
   bandpass, a hair of grit, and a long metal-room tail. Never loud —
   the master compressor and a 0.55 bus make sure of it.
   ============================================================ */

import { audioGraph } from "./ambience.js";

let micStream = null;
let selfAna = null, selfSrc = null, selfBuf = null, selfLvl = 0;   // your own mic level (for the mirror)
let recorder = null;
let sendFn = null;
let myUid = null;
let mode = "off";           // off | ptt | open
let arenaFx = false;
const players = new Map();  // uid -> output chain + playhead

// the DJ broadcast is its own pipeline: a loopback input (system audio / shared
// tab) recorded full-range by ONE continuous MediaRecorder. unlike the walkie
// chunks, these are NOT self-contained — they're a single Opus stream sliced for
// transport, so the encoder never re-primes (that per-chunk re-prime was the old
// glitch). the far side reassembles them with MSE and plays them as music.
let djStream = null;        // the audio we record + ship (device or shared tab)
let djShareStream = null;   // the raw getDisplayMedia stream, kept so we can fully stop it
let djRec = null;
let djLive = false;
let onDJEnded = null;       // fires if a shared tab/screen is stopped from the browser bar
let inClubFlag = false;     // set by main.js — dj audio is club-only
let djBus = null;           // one shared gain → master (cat. E taps it for reactive light)
// broadcaster: one continuous recorder, a generation tag, and the cached init
// segment (the first blob — header + first cluster) so late arrivals bootstrap.
let djGen = 0;
let djInitB64 = null;
let djInitTimer = null;
const DJ_TIMESLICE = 400;   // ms per chunk — pace, not a re-encode boundary
// listener: one Media Source Extensions pipeline per broadcaster. chunks from a
// single continuous encode are NOT self-contained, so we feed them to a
// SourceBuffer and play through a hidden <audio> routed into the web-audio graph.
const djPipes = new Map();  // uid -> { ms, audioEl, sb, srcNode, queue, gen, ... }
// one analyser watches whatever music reaches the club — the listener's
// djBus, or the broadcaster's own stream — so the lights can dance to it
let djAna = null, djAnaSrc = null, djAnaBuf = null;

function pickMime() {
  if (!window.MediaRecorder) return null;
  for (const m of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"]) {
    if (MediaRecorder.isTypeSupported(m)) return m;
  }
  return null;
}

async function ensureMic() {
  if (micStream) return true;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    // a terminal analyser on our own mic so the mirror can show our glow (never
    // connected to output → no echo)
    try {
      const { ctx } = audioGraph();
      if (ctx && !selfAna) {
        selfSrc = ctx.createMediaStreamSource(micStream);
        selfAna = ctx.createAnalyser(); selfAna.fftSize = 256;
        selfBuf = new Uint8Array(selfAna.fftSize);
        selfSrc.connect(selfAna);
      }
    } catch (e) {}
    return true;
  } catch (e) {
    return false;
  }
}

function blobToB64(blob) {
  return new Promise((res) => {
    const r = new FileReader();
    r.onloadend = () => res(String(r.result).split(",")[1] || "");
    r.readAsDataURL(blob);
  });
}

/* ---- feedback control ---------------------------------------------------
   Peer voice is decoded into the WEB AUDIO graph (makePlayer -> master), not
   an <audio> element. The browser's `echoCancellation` can only subtract what
   it knows it is rendering, and on phones Web Audio output is generally NOT
   in that reference signal. So the constraint is switched on and blind: your
   voice leaves their speaker, their mic hears it, and it arrives back at you.

   Two guards, no ML needed:
     GATE      don't transmit a chunk that never rose above speech level, so
               room tone and a distant speaker never go out at all.
     DUCK      in open-mic mode, don't transmit while a peer's voice is
               actually coming out of your speaker. The loop needs both ends
               live at once; keeping one end quiet means it cannot start.
   PTT is exempt from DUCK on purpose: you are holding a button down, you
   mean it, and you can hear the result and let go.                        */
const GATE_ON = 0.055;      // mic RMS that counts as somebody speaking
const GATE_OFF = 0.030;     // ...and where it lets go (hysteresis, no chatter)
const DUCK_AT = 0.045;      // a peer this loud is audibly in the room with you
let chunkPeak = 0, gateOpen = false, duckedChunk = false, suppressed = 0;
let sentChunks = 0, sendFailures = 0;

function rmsOf(ana, buf) {
  ana.getByteTimeDomainData(buf);
  let sum = 0;
  for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
  return Math.sqrt(sum / buf.length);
}
// is anyone else's voice leaving the speaker right this moment?
function remoteLoud() {
  let peak = 0;
  for (const pl of players.values()) {
    try { peak = Math.max(peak, rmsOf(pl.ana, pl.buf)); } catch (e) {}
  }
  return peak;
}

let walkieOn = false;        // is the chunk loop running right now?
function startWalkie() {
  if (walkieOn || mode === "off" || !micStream || pub.state === "live") return;
  if (!window.MediaRecorder || !pickMime()) return;
  walkieOn = true;
  recordLoop();
}
function recordLoop() {
  // the live line is up (or you stopped talking): the walkie stands down
  if (mode === "off" || !micStream || pub.state === "live") { walkieOn = false; return; }
  const mime = pickMime();
  let rec;
  try {
    rec = new MediaRecorder(micStream, mime ? { mimeType: mime, audioBitsPerSecond: 24000 } : undefined);
  } catch (e) { walkieOn = false; return; }
  recorder = rec;
  const parts = [];
  rec.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
  rec.onstop = async () => {
    // fail OPEN: if the analyser never got built we cannot measure anything,
    // and a gate that can't measure must not be the reason nobody can talk
    const canMeasure = !!selfAna;
    /* Push-to-talk is an explicit choice to transmit. Headset microphones can
       report a much lower RMS level than desktop mics, so making a held B/Y
       press clear the open-mic speech gate could turn a real voice into
       silence. The gate still protects open mic; PTT sends while held. */
    const speech = mode === "ptt" || !canMeasure || chunkPeak > (gateOpen ? GATE_OFF : GATE_ON);
    gateOpen = speech;
    const feedback = mode === "open" && duckedChunk;   // see "feedback control"
    if (parts.length && mode !== "off" && speech && !feedback && pub.state !== "live") {
      const blob = new Blob(parts, { type: rec.mimeType });
      if (blob.size > 200 && blob.size < 48000 && sendFn) {
        const data = await blobToB64(blob);
        try { await sendFn({ uid: myUid, mime: rec.mimeType, data }); sentChunks++; }
        catch (e) { sendFailures++; }
      }
    } else if (feedback) { suppressed++; }
    recordLoop();          // straight into the next chunk
  };
  rec.start();
  // watch the mic and the room across this chunk, not just at its edges
  chunkPeak = 0; duckedChunk = false;
  const watch = setInterval(() => {
    try {
      if (selfAna) chunkPeak = Math.max(chunkPeak, rmsOf(selfAna, selfBuf));
      if (remoteLoud() > DUCK_AT) duckedChunk = true;
    } catch (e) {}
  }, 50);
  setTimeout(() => {
    clearInterval(watch);
    try { if (rec.state !== "inactive") rec.stop(); } catch (e) {}
  }, 600);
}

// go live: ONE recorder, started with a timeslice so it emits a chunk every
// DJ_TIMESLICE ms WITHOUT stopping. the first chunk carries the WebM init
// segment (header + tracks); the rest are bare media clusters. we cache the
// init and re-broadcast it on a timer so anyone who walks in mid-set can
// bootstrap their decoder.
function startDJBroadcast() {
  if (!djLive || !djStream) return;
  const mime = pickMime();
  let rec;
  try {
    rec = new MediaRecorder(djStream, mime ? { mimeType: mime, audioBitsPerSecond: 128000 } : undefined);
  } catch (e) { djLive = false; return; }
  djRec = rec;
  djGen = Date.now();         // a fresh generation so listeners drop any old set
  djInitB64 = null;
  rec.ondataavailable = async (e) => {
    if (!djLive || !e.data || !e.data.size || !sendFn) return;
    if (e.data.size > 220000) return;            // safety: stay under the broadcast cap
    const data = await blobToB64(e.data);
    const isInit = djInitB64 === null;
    if (isInit) djInitB64 = data;
    try { sendFn({ uid: myUid, mime: rec.mimeType, dj: true, cont: true, gen: djGen, init: isInit, data }); } catch (e2) {}
  };
  try { rec.start(DJ_TIMESLICE); } catch (e) { djLive = false; djRec = null; return; }
  // re-send the init segment ~once a second so late joiners can start decoding
  djInitTimer = setInterval(() => {
    if (djLive && djInitB64 && sendFn) {
      try { sendFn({ uid: myUid, mime: rec.mimeType, dj: true, cont: true, gen: djGen, init: true, data: djInitB64 }); } catch (e) {}
    }
  }, 1200);
}

// ---- listener side: one MSE pipeline per broadcaster ----
function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// append the next queued chunk when the SourceBuffer is free
function pumpPipe(pipe) {
  if (!pipe.ready || !pipe.sb || pipe.sb.updating || !pipe.queue.length) return;
  const data = pipe.queue.shift();
  try { pipe.sb.appendBuffer(data); }
  catch (e) {
    if (e && e.name === "QuotaExceededError") {
      // ran out of room — drop the oldest buffered second, retry this chunk next tick
      try {
        const b = pipe.audioEl.buffered;
        if (b.length) pipe.sb.remove(b.start(0), Math.max(b.start(0) + 0.1, pipe.audioEl.currentTime - 1));
      } catch (e2) {}
      pipe.queue.unshift(data);
    }
    // any other append error: the stream desynced — rebuild on the next init
    else resetPipe(pipe.uid);
  }
}

// keep playback pinned to the live edge and free buffered audio behind it
function chasePipe(pipe) {
  const el = pipe.audioEl;
  let b;
  try { b = el.buffered; } catch (e) { return; }
  if (!b.length) return;
  const end = b.end(b.length - 1);
  if (end - el.currentTime > 0.9 || el.currentTime < b.start(0)) {
    try { el.currentTime = Math.max(b.start(0), end - 0.25); } catch (e) {}
  }
  if (el.paused) el.play().catch(() => {});
  if (pipe.sb && !pipe.sb.updating) {
    const cut = el.currentTime - 1.5;
    if (cut > b.start(0) + 0.5) { try { pipe.sb.remove(b.start(0), cut); } catch (e) {} }
  }
}

function ensureDJPipe(ctx, master, uid, mime) {
  if (!window.MediaSource || !mime || !MediaSource.isTypeSupported(mime)) return null;
  const ms = new MediaSource();
  const audioEl = new Audio();
  audioEl.src = URL.createObjectURL(ms);
  audioEl.preload = "auto";
  const pipe = { uid, ms, audioEl, sb: null, mime, queue: [], ready: false, srcNode: null, gen: null };
  ms.addEventListener("sourceopen", () => {
    if (djPipes.get(uid) !== pipe) return;          // superseded while opening
    try {
      const sb = ms.addSourceBuffer(mime);
      sb.mode = "sequence";                          // ignore internal timecodes, lay clusters end-to-end
      sb.addEventListener("updateend", () => { pumpPipe(pipe); chasePipe(pipe); });
      sb.addEventListener("error", () => resetPipe(uid));
      pipe.sb = sb;
      pipe.ready = true;
      pumpPipe(pipe);
    } catch (e) { resetPipe(uid); }
  }, { once: true });
  // route the element into the web-audio graph: this pulls its output OFF the
  // speakers and onto the dj bus (→ master + reactive-light analyser)
  try {
    pipe.srcNode = ctx.createMediaElementSource(audioEl);
    pipe.srcNode.connect(ensureDJBus(ctx, master));
  } catch (e) {}
  audioEl.play().catch(() => {});
  djPipes.set(uid, pipe);
  return pipe;
}

function resetPipe(uid) {
  const pipe = djPipes.get(uid);
  if (!pipe) return;
  djPipes.delete(uid);
  try { pipe.audioEl.pause(); } catch (e) {}
  try { if (pipe.srcNode) pipe.srcNode.disconnect(); } catch (e) {}
  try { if (pipe.ms.readyState === "open") pipe.ms.endOfStream(); } catch (e) {}
  try { URL.revokeObjectURL(pipe.audioEl.src); } catch (e) {}
  try { pipe.audioEl.removeAttribute("src"); pipe.audioEl.load(); } catch (e) {}
}

function ensureDJBus(ctx, master) {
  if (djBus) return djBus;
  djBus = ctx.createGain();
  djBus.gain.value = 0.95;               // full and loud — it's the set, not a voice
  djBus.connect(master);
  djBus.connect(ensureAnalyser(ctx));    // a silent tap for the reactive lights
  return djBus;
}

// a terminal analyser (output unconnected) so reading it never colors the
// sound. fed by the dj bus (listener) or the loopback stream (broadcaster).
function ensureAnalyser(ctx) {
  if (djAna) return djAna;
  djAna = ctx.createAnalyser();
  djAna.fftSize = 256;
  djAna.smoothingTimeConstant = 0.55;    // smooth enough to breathe, not strobe
  djAnaBuf = new Uint8Array(djAna.frequencyBinCount);
  return djAna;
}

// tap our own outgoing stream into the analyser so the room reacts to the set
// we're playing — we never receive our own chunks back over the wire
function tapForLights() {
  try {
    const { ctx } = audioGraph();
    if (ctx && djStream) { djAnaSrc = ctx.createMediaStreamSource(djStream); djAnaSrc.connect(ensureAnalyser(ctx)); }
  } catch (e) {}
}

function gritCurve() {
  const c = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const x = (i / 127.5) - 1;
    c[i] = Math.tanh(x * 1.8);
  }
  return c;
}

function makePlayer(ctx, master) {
  const out = ctx.createGain();
  out.gain.value = 0.55;                 // present, never loud
  out.connect(master);
  const dryIn = ctx.createGain();
  dryIn.connect(out);
  // the squawk box: bandpass → soft clip → dry tap + arena tail
  const fxIn = ctx.createGain();
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 0.9;
  const shaper = ctx.createWaveShaper();
  shaper.curve = gritCurve();
  fxIn.connect(bp).connect(shaper);
  const fxDry = ctx.createGain();
  fxDry.gain.value = 0.75;
  shaper.connect(fxDry).connect(out);
  const d1 = ctx.createDelay(1); d1.delayTime.value = 0.19;
  const d2 = ctx.createDelay(1); d2.delayTime.value = 0.31;
  const fb = ctx.createGain(); fb.gain.value = 0.42;
  const damp = ctx.createBiquadFilter(); damp.type = "lowpass"; damp.frequency.value = 2200;
  const wet = ctx.createGain(); wet.gain.value = 0.3;
  shaper.connect(d1); d1.connect(d2); d2.connect(damp).connect(fb).connect(d1);
  d1.connect(wet); d2.connect(wet); wet.connect(out);
  // a silent analyser tap on this voice so each speaker's blob can glow + flap
  // its mouth to their own live level (an envelope follower, read per frame)
  const ana = ctx.createAnalyser();
  ana.fftSize = 256;
  out.connect(ana);
  /* a send into the bathroom's convolver, per SPEAKER. It has to be per
     speaker and not one flag on the bus: what matters is where the person
     talking is standing, not where you are. Someone shouting from the stalls
     should sound like it while the room outside stays dry. Built lazily —
     ambience only makes that reverb when something asks for it. */
  const bath = ctx.createGain();
  bath.gain.value = 0;
  out.connect(bath);
  /* one way in, two gates. A walkie chunk used to pick dry-or-squawk at the
     moment it was scheduled, which was fine for something 600 ms long. A live
     line is ONE source for the whole visit, so the choice has to be a pair of
     gains that can be turned while it plays. */
  const inp = ctx.createGain();
  const dryGate = ctx.createGain(), fxGate = ctx.createGain();
  dryGate.gain.value = arenaFx ? 0 : 1;
  fxGate.gain.value = arenaFx ? 1 : 0;
  inp.connect(dryGate).connect(dryIn);
  inp.connect(fxGate).connect(fxIn);
  return { out, dryIn, fxIn, inp, dryGate, fxGate, bath, bathOn: false,
           playhead: 0, ana, buf: new Uint8Array(ana.fftSize), level: 0 };
}

/* ============================================================
   THE LIVE LINE
   ============================================================ */
let sfuFn = null;            // (path, body, method) -> { status, data } — the SFU broker
let signalFn = null;         // (payload) -> void — a tiny announcement over presence
let iceFn = null;            // () -> extra ICE servers (TURN), or null
let lineWanted = true;       // false once we know there is no SFU to talk to
const pub = { pc: null, session: null, track: null, state: "idle", gen: 0, fails: 0, retryAt: 0, since: 0 };
const subs = new Map();      // uid -> { uid, session, track, pc, el, src, state, seenAt, deadAt }
let lineTimer = null;

const rtcOK = () => lineWanted && !!sfuFn && !!signalFn && typeof RTCPeerConnection !== "undefined";
function pcConfig() {
  // the SFU is a public edge, so plain STUN nearly always does it. TURN (over
  // TCP/TLS too) is there for the network that will not pass UDP at all.
  let ice = [{ urls: "stun:stun.cloudflare.com:3478" }];
  try { const extra = iceFn && iceFn(); if (extra && extra.length) ice = extra; } catch (e) {}
  return { iceServers: ice, bundlePolicy: "max-bundle" };
}
const okRes = (r) => r && r.status < 300 && r.data;

function announce() {
  if (pub.state !== "live" || !signalFn) return;
  try { signalFn({ kind: "vox", uid: myUid, session: pub.session, track: pub.track }); } catch (e) {}
}

function dropPub(tell) {
  pub.gen++;
  if (tell && pub.session && signalFn) { try { signalFn({ kind: "vox-off", uid: myUid, session: pub.session }); } catch (e) {} }
  if (pub.pc) { try { pub.pc.onconnectionstatechange = null; pub.pc.close(); } catch (e) {} }
  pub.pc = null; pub.session = null; pub.track = null; pub.state = "idle";
}

async function ensurePublished() {
  if (!rtcOK() || !micStream) return;
  if (pub.state === "live" || pub.state === "connecting") return;
  if (Date.now() < pub.retryAt) return;
  const track = micStream.getAudioTracks()[0];
  if (!track) return;
  pub.state = "connecting";
  const gen = ++pub.gen;
  let pc = null;
  const fail = (e) => {
    if (gen !== pub.gen) return;
    // if the room was already pulling this line, tell it — otherwise every
    // listener keeps ignoring our walkie for the 12 s it takes to notice
    if (pub.session && signalFn) { try { signalFn({ kind: "vox-off", uid: myUid, session: pub.session }); } catch (e2) {} }
    try { if (pc) pc.close(); } catch (e2) {}
    pub.pc = null; pub.session = null; pub.track = null; pub.state = "idle";
    pub.fails++;
    // no broker at all (local mode) is not going to get better by asking again
    if (e && /sfu unavailable/.test(String(e.message || e))) lineWanted = false;
    pub.retryAt = Date.now() + Math.min(30000, 1500 * Math.pow(2, Math.min(5, pub.fails)));
    startWalkie();               // somebody is talking: don't leave them mute while we retry
  };
  try {
    const s = await sfuFn("sessions/new");
    if (!okRes(s) || !s.data.sessionId) throw new Error("sfu session failed");
    if (gen !== pub.gen) return;
    pc = new RTCPeerConnection(pcConfig());
    const tr = pc.addTransceiver(track, { direction: "sendonly" });
    await pc.setLocalDescription(await pc.createOffer());
    const name = "vox-" + Math.random().toString(36).slice(2, 10);
    const r = await sfuFn(`sessions/${s.data.sessionId}/tracks/new`, {
      sessionDescription: { type: "offer", sdp: pc.localDescription.sdp },
      tracks: [{ location: "local", mid: tr.mid, trackName: name }],
    });
    if (!okRes(r) || !r.data.sessionDescription) throw new Error("sfu publish failed");
    if (gen !== pub.gen) { try { pc.close(); } catch (e) {} return; }
    await pc.setRemoteDescription(r.data.sessionDescription);
    pub.pc = pc; pub.session = s.data.sessionId; pub.track = name;
    // speech, not music: 40 kbps of Opus is already more than a voice needs
    try {
      const snd = tr.sender, prm = snd.getParameters();
      if (!prm.encodings || !prm.encodings.length) prm.encodings = [{}];
      prm.encodings[0].maxBitrate = 40000;
      snd.setParameters(prm).catch(() => {});
    } catch (e) {}
    const settle = () => {
      if (gen !== pub.gen) return;
      const st = pc.connectionState;
      if (st === "connected" && pub.state !== "live") {
        pub.state = "live"; pub.fails = 0; pub.since = Date.now();
        announce();
      } else if (st === "failed" || st === "closed") {
        fail(new Error("line dropped"));
      }
    };
    pc.onconnectionstatechange = settle;
    settle();
    // a line that never connects must not sit in "connecting" forever
    setTimeout(() => { if (gen === pub.gen && pub.state === "connecting") fail(new Error("line timeout")); }, 12000);
  } catch (e) { fail(e); }
}

function dropSub(uid) {
  const sub = subs.get(uid);
  if (!sub) return;
  subs.delete(uid);
  try { if (sub.src) sub.src.disconnect(); } catch (e) {}
  try { if (sub.el) { sub.el.pause(); sub.el.srcObject = null; } } catch (e) {}
  try { if (sub.pc) { sub.pc.ontrack = sub.pc.onconnectionstatechange = null; sub.pc.close(); } } catch (e) {}
}

async function subscribe(uid, session, track) {
  if (!rtcOK() || !uid || uid === myUid || !session || !track) return;
  const now = Date.now();
  let sub = subs.get(uid);
  if (sub && sub.session === session) {
    sub.seenAt = now;
    if (sub.state !== "dead") return;                 // already pulling this line
    if (now - sub.deadAt < 4000) return;              // just failed — give it a breath
  }
  const { ctx, master } = audioGraph();
  if (!ctx) return;                                   // nobody has clicked in yet; the next announce retries
  if (sub) dropSub(uid);
  sub = { uid, session, track, pc: null, el: null, src: null, state: "connecting", seenAt: now, deadAt: 0 };
  subs.set(uid, sub);
  const mine = () => subs.get(uid) === sub;
  const die = () => {
    if (!mine()) return;
    try { if (sub.src) sub.src.disconnect(); } catch (e) {}
    try { if (sub.pc) { sub.pc.ontrack = sub.pc.onconnectionstatechange = null; sub.pc.close(); } } catch (e) {}
    sub.pc = null; sub.src = null; sub.state = "dead"; sub.deadAt = Date.now();
  };
  try {
    const s = await sfuFn("sessions/new");
    if (!okRes(s) || !s.data.sessionId) throw new Error("sfu session failed");
    if (!mine()) return;
    const pc = new RTCPeerConnection(pcConfig());
    sub.pc = pc;
    pc.ontrack = (e) => {
      if (!mine() || sub.src) return;
      const stream = new MediaStream([e.track]);
      /* Chrome will not pull a remote WebRTC stream that is ONLY wired into
         Web Audio — the graph reads silence until some media element is also
         holding it. So a muted element holds it, and the sound itself goes
         through the same per-speaker chain the walkie used: the squawk box,
         the bathroom send, the level tap that flaps their mouth. */
      try {
        const el = new Audio();
        el.muted = true; el.srcObject = stream;
        el.play().catch(() => {});
        sub.el = el;
      } catch (e2) {}
      try {
        let pl = players.get(uid);
        if (!pl) { pl = makePlayer(ctx, master); players.set(uid, pl); }
        sub.src = ctx.createMediaStreamSource(stream);
        sub.src.connect(pl.inp);
      } catch (e2) { die(); }
    };
    pc.onconnectionstatechange = () => {
      if (!mine()) return;
      const st = pc.connectionState;
      if (st === "connected") sub.state = "live";
      else if (st === "failed" || st === "closed") die();
    };
    const r = await sfuFn(`sessions/${s.data.sessionId}/tracks/new`, {
      tracks: [{ location: "remote", sessionId: session, trackName: track }],
    });
    if (!okRes(r) || !r.data.sessionDescription) throw new Error("sfu pull failed");
    if (!mine()) { try { pc.close(); } catch (e) {} return; }
    await pc.setRemoteDescription(r.data.sessionDescription);       // an offer from the SFU
    await pc.setLocalDescription(await pc.createAnswer());
    if (r.data.requiresImmediateRenegotiation) {
      await sfuFn(`sessions/${s.data.sessionId}/renegotiate`,
        { sessionDescription: { type: "answer", sdp: pc.localDescription.sdp } }, "PUT");
    }
    setTimeout(() => { if (mine() && sub.state === "connecting") die(); }, 12000);
  } catch (e) { die(); }
}

// once a second: say we're here, retry what fell over, let go of who left
function lineTick() {
  const now = Date.now();
  if (micStream && mode !== "off" && pub.state === "idle") ensurePublished();
  if (pub.state === "live") {
    if (now - (pub.saidAt || 0) > 3000) { pub.saidAt = now; announce(); }
  }
  // a speaker we haven't heard announce in 12 s has gone (closed the tab,
  // changed rooms, lost their line) — stop holding a connection open for them
  for (const [uid, sub] of [...subs]) if (now - sub.seenAt > 12000) dropSub(uid);
}

// the mic follows the mode: a disabled track sends silence, costs nothing,
// and comes back instantly — which is what makes push-to-talk feel live
function applyMicGate() {
  if (!micStream) return;
  const on = mode !== "off";
  for (const t of micStream.getAudioTracks()) { try { t.enabled = on; } catch (e) {} }
}

export const voice = {
  /* `line` is how the live transport reaches the world: the SFU broker, a way
     to make a small announcement to the room, and optional TURN servers. Left
     out (or with no backend behind it) everything falls back to the walkie. */
  init(uid, send, line = null) {
    myUid = uid; sendFn = send;
    if (line) { sfuFn = line.sfu || null; signalFn = line.signal || null; iceFn = line.ice || null; }
    if (!lineTimer) lineTimer = setInterval(lineTick, 1000);
    // tell the room the line is closing, so nobody holds it open for 12 s
    addEventListener("pagehide", () => dropPub(true));
  },
  supported: () => !!(navigator.mediaDevices &&
    (typeof RTCPeerConnection !== "undefined" || (window.MediaRecorder && pickMime()))),
  // a "vox" announcement from someone in the room: pull their line
  handleSignal(p) {
    if (!p || p.uid === myUid) return;
    if (p.kind === "vox") subscribe(p.uid, p.session, p.track);
    else if (p.kind === "vox-off") { const sub = subs.get(p.uid); if (sub && (!p.session || sub.session === p.session)) dropSub(p.uid); }
  },
  // who is actually in the room with you right now. anyone else's line is let
  // go at once (they changed rooms or left); a NEW face gets told about ours.
  setPeers(uids) {
    const here = new Set(uids);
    for (const uid of [...subs.keys()]) if (!here.has(uid)) dropSub(uid);
    pub.saidAt = 0;                       // announce on the next tick
  },
  /* changing presence channels (in or out of the venue). Call it BEFORE the
     switch: the room you are leaving is told your line is gone, and everyone
     you were hearing is dropped. The room you arrive in learns about you on
     the next announce — the line itself never has to be rebuilt. */
  leaveSpace() {
    if (pub.session && signalFn) { try { signalFn({ kind: "vox-off", uid: myUid, session: pub.session }); } catch (e) {} }
    for (const uid of [...subs.keys()]) dropSub(uid);
    pub.saidAt = 0;
  },
  // what the diagnostics readout shows — the only way to see any of this from
  // inside a headset
  lineStats: () => ({
    mode, transport: pub.state === "live" ? "live" : (walkieOn ? "walkie" : "idle"),
    pub: pub.state, wanted: lineWanted,
    hearing: [...subs.values()].map((x) => ({ uid: x.uid, state: x.state })),
  }),
  _forceWalkie() { lineWanted = false; dropPub(true); for (const uid of [...subs.keys()]) dropSub(uid); },
  mode: () => mode,
  isOn: () => mode !== "off",
  // how many chunks the anti-feedback duck has swallowed. main.js watches this
  // to tell you your speaker is looping back into your mic.
  suppressedCount: () => suppressed,
  transportStats: () => ({ sent: sentChunks, failed: sendFailures }),
  setArenaFx(on) {
    arenaFx = !!on;
    const { ctx } = audioGraph();
    for (const pl of players.values()) {
      const t = ctx ? ctx.currentTime : 0;
      try { pl.dryGate.gain.setTargetAtTime(arenaFx ? 0 : 1, t, 0.05); pl.fxGate.gain.setTargetAtTime(arenaFx ? 1 : 0, t, 0.05); } catch (e) {}
    }
  },
  /* main.js knows where everyone is standing; it tells us, per uid, per frame.
     `send` is the node ambience hands back for its tiled-room convolver — we
     take it as an argument so voice.js never has to import the audio room. */
  setSpeakerBath(uid, wet, send) {
    const pl = players.get(uid);
    if (!pl || !send) return;
    if (!pl.bathOn) { try { pl.bath.connect(send); pl.bathOn = true; } catch (e) { return; } }
    const g = pl.bath.gain;
    /* THIS LINE FROZE THE WORLD. It used to read `ctx.currentTime` — and no
       `ctx` exists in this scope, only inside the functions that asked
       audioGraph() for one. It is only evaluated when the wet level actually
       has to move, i.e. the first frame somebody who has spoken is standing
       on the tile, so it hid. Then it threw from inside the animation
       callback every frame, and three.js re-arms its loop AFTER the callback
       returns: the room never drew again. bathloop.js is the proof. */
    if (pl.bathWet === wet) return;
    pl.bathWet = wet;
    const { ctx } = audioGraph();
    try { g.setTargetAtTime(wet, ctx ? ctx.currentTime : 0, 0.12); } catch (e) {}
  },
  setInClub(on) {
    inClubFlag = !!on;
    if (!inClubFlag) {
      // left the club — tear down every music pipeline so a re-entry rebuilds
      // from a fresh init segment at the live edge, not a stale backlog
      for (const uid of [...djPipes.keys()]) resetPipe(uid);
    }
  },
  djLive: () => djLive,
  // smoke-test only: per-broadcaster pipeline health (buffered seconds, playhead)
  _pipes: () => [...djPipes.values()].map(p => {
    let buffered = -1;
    try { const b = p.audioEl.buffered; buffered = b.length ? (b.end(b.length - 1) - b.start(0)) : 0; } catch (e) {}
    return { gen: p.gen, ready: p.ready, queued: p.queue.length, buffered, t: p.audioEl.currentTime, paused: p.audioEl.paused };
  }),
  // YOUR own mic level (0..1), envelope-followed — for the mirror, since you
  // never hear yourself. only "hot" while actually talking (mode !== off), so
  // the glow tracks what others would actually hear.
  selfLevel() {
    if (mode === "off" || !selfAna) { selfLvl += (0 - selfLvl) * 0.12; return selfLvl; }
    selfAna.getByteTimeDomainData(selfBuf);
    let sum = 0;
    for (let i = 0; i < selfBuf.length; i++) { const v = (selfBuf[i] - 128) / 128; sum += v * v; }
    const rms = Math.sqrt(sum / selfBuf.length);
    const target = Math.min(1, rms * 3.4);
    const k = target > selfLvl ? 0.5 : 0.12;
    selfLvl += (target - selfLvl) * k;
    return selfLvl;
  },
  // live voice level (0..1) for one speaker, smoothed as an envelope follower —
  // ghosts.js reads this each frame to glow + open the mouth of their blob.
  // 0 when they're not talking (no chunks playing → signal decays to silence).
  level(uid) {
    const pl = players.get(uid);
    if (!pl || !pl.ana) return 0;
    pl.ana.getByteTimeDomainData(pl.buf);
    let sum = 0;
    for (let i = 0; i < pl.buf.length; i++) { const v = (pl.buf[i] - 128) / 128; sum += v * v; }
    const rms = Math.sqrt(sum / pl.buf.length);
    const target = Math.min(1, rms * 3.4);          // speech sits low — scale it up
    const k = target > pl.level ? 0.5 : 0.12;        // snappy attack, gentle release
    pl.level += (target - pl.level) * k;
    return pl.level;
  },
  // main.js wants to know if a shared tab/screen was killed from the browser bar
  setOnDJEnded(fn) { onDJEnded = fn; },
  canShare: () => !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia),

  // the audio inputs a dj can pick from — labels only show once we hold a
  // grant, so take a throwaway one first if they're hidden, then release it.
  async listInputs() {
    if (!navigator.mediaDevices?.enumerateDevices) return [];
    let devs = await navigator.mediaDevices.enumerateDevices().catch(() => []);
    let ins = devs.filter(d => d.kind === "audioinput");
    if (ins.some(d => !d.label)) {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        s.getTracks().forEach(t => t.stop());
        devs = await navigator.mediaDevices.enumerateDevices();
        ins = devs.filter(d => d.kind === "audioinput");
      } catch (e) {}
    }
    return ins.map(d => ({ deviceId: d.deviceId, label: d.label || "audio input" }));
  },

  // go live off a chosen input — every processor OFF so the music is clean
  async startDJ(deviceId) {
    if (!this.supported()) return false;
    try {
      djStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          echoCancellation: false, noiseSuppression: false, autoGainControl: false,
          channelCount: 2,
        },
      });
    } catch (e) { return false; }
    djLive = true;
    tapForLights();
    startDJBroadcast();
    return true;
  },

  // the easy path: share a Chrome tab (with "share tab audio") or the whole
  // screen with system audio — no loopback driver to install. we keep only
  // the sound; the captured picture is thrown away immediately.
  async startDJShare() {
    if (!this.canShare()) return false;
    let disp;
    try {
      disp = await navigator.mediaDevices.getDisplayMedia({
        video: true,   // chrome won't show the picker for audio alone
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
    } catch (e) { return false; }     // they hit cancel
    const aud = disp.getAudioTracks();
    if (!aud.length) { disp.getTracks().forEach(t => t.stop()); return "no-audio"; }
    disp.getVideoTracks().forEach(t => t.stop());     // we only ever wanted the sound
    djShareStream = disp;
    djStream = new MediaStream(aud);
    // if they click the browser's "Stop sharing" pill, end the set cleanly
    aud[0].addEventListener("ended", () => { this.stopDJ(); if (onDJEnded) try { onDJEnded(); } catch (e) {} });
    djLive = true;
    tapForLights();
    startDJBroadcast();
    return true;
  },
  stopDJ() {
    djLive = false;
    if (djInitTimer) { clearInterval(djInitTimer); djInitTimer = null; }
    djInitB64 = null;
    try { if (djRec && djRec.state !== "inactive") djRec.stop(); } catch (e) {}
    djRec = null;
    try { if (djAnaSrc) djAnaSrc.disconnect(); } catch (e) {}
    djAnaSrc = null;
    if (djStream) { djStream.getTracks().forEach(t => t.stop()); djStream = null; }
    if (djShareStream) { djShareStream.getTracks().forEach(t => t.stop()); djShareStream = null; }
  },

  // 0..1 energy from the bass/low-mids of whatever's on the decks. lifted,
  // because recorded music sits low in the byte spectrum.
  djLevel() {
    if (!djAna) return 0;
    djAna.getByteFrequencyData(djAnaBuf);
    let sum = 0; const n = Math.min(djAnaBuf.length, 40);
    for (let i = 0; i < n; i++) sum += djAnaBuf[i];
    return Math.min(1, (sum / n / 255) * 1.8);
  },

  /* --- settling the mic BEFORE a headset session starts ------------------
     A permission prompt is DOM, and DOM does not exist inside an immersive
     session — so the first push-to-talk in a headset used to throw the prompt
     at a browser that couldn't draw it, and Quest's answer is to drop you out
     of VR to ask. You allowed it, then had to walk back in.

     `micPermission` asks the browser what it already decided, WITHOUT
     prompting. Safari doesn't implement the query for the mic, and "unknown"
     is treated exactly like "prompt": ask on the flat screen and find out. --- */
  async micPermission() {
    if (micStream) return "granted";
    try {
      const st = await navigator.permissions.query({ name: "microphone" });
      return st.state;
    } catch (e) { return "unknown"; }
  },
  /* Open the mic purely to get the ANSWER, then hold nothing: the stream is
     stopped again straight away, so entering VR does not light the recording
     indicator for someone who never speaks. The mic opens for real when you
     press to talk, exactly as it does on a flat screen — the only thing this
     bought is that the asking already happened. */
  async primeMic() {
    if (micStream) return true;
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      s.getTracks().forEach((t) => { try { t.stop(); } catch (e) {} });
      return true;
    } catch (e) { return false; }
  },

  async startTalk(open = false) {
    if (!this.supported()) return false;
    if (!(await ensureMic())) return false;
    mode = open ? "open" : "ptt";
    applyMicGate();
    /* bring the line up in the background, and let the walkie carry the first
       second or two while it connects. Once the line is live the chunk loop
       stands down by itself and never starts again — the line stays up
       between presses, so the NEXT time you talk there is nothing to wait for. */
    ensurePublished();
    startWalkie();
    return true;
  },
  leaveOpen() { if (mode !== "off") mode = "open"; },
  stopTalk() {
    mode = "off";
    applyMicGate();          // the line stays up, the mic goes silent on it
    try { if (recorder && recorder.state !== "inactive") recorder.stop(); } catch (e) {}
    recorder = null;
  },

  // an incoming chunk from someone else, chained onto their playhead
  async handleChunk(p) {
    if (!p || !p.data || p.uid === myUid) return;
    if (p.dj && !inClubFlag) return;       // the set only plays inside the club
    /* (the venue used to drop every voice chunk here — "sealed: only the set
       and chat". Two people standing in it together could not hear each
       other, which is not what a room is. It rides its own presence channel,
       so who hears whom is already settled by who is actually in there.) */
    // we already have this person's live line: their walkie is an echo of it
    if (!p.dj) { const sub = subs.get(p.uid); if (sub && sub.state === "live") return; }
    const { ctx, master } = audioGraph();
    if (!ctx) return;
    if (p.dj) {
      // music: a continuous Opus stream sliced for transport. feed each slice to
      // this broadcaster's MSE pipeline; the chase logic keeps us at the live edge.
      if (!p.cont) return;                 // legacy self-contained chunks no longer supported
      let pipe = djPipes.get(p.uid);
      if (pipe && pipe.gen !== p.gen) { resetPipe(p.uid); pipe = null; }   // DJ restarted → rebuild
      if (!pipe) {
        if (!p.init) return;               // wait for an init segment to bootstrap the decoder
        pipe = ensureDJPipe(ctx, master, p.uid, p.mime);
        if (!pipe) return;                 // MSE can't decode this here (e.g. Safari + webm)
        pipe.gen = p.gen;
      } else if (p.init) {
        return;                            // already bootstrapped — ignore the re-broadcast init
      }
      let bytes;
      try { bytes = b64ToBytes(p.data); } catch (e) { return; }
      pipe.queue.push(bytes);
      if (pipe.queue.length > 40) pipe.queue.splice(0, pipe.queue.length - 40);  // cap a runaway backlog
      pumpPipe(pipe);
      return;
    }
    let audio;
    try {
      const buf = await fetch(`data:${p.mime || "audio/webm"};base64,${p.data}`).then(r => r.arrayBuffer());
      audio = await ctx.decodeAudioData(buf);
    } catch (e) { return; }
    let pl = players.get(p.uid);
    if (!pl) { pl = makePlayer(ctx, master); players.set(p.uid, pl); }
    const src = ctx.createBufferSource();
    src.buffer = audio;
    src.connect(pl.inp);
    /* the playhead can only ever slip LATER: three chunks landing together
       after a network stall queue up end to end and the speaker stays that
       far behind for as long as they keep talking. If we have drifted more
       than a chunk and a half behind real time, drop back to now — a small
       skip once is better than a growing delay for the rest of the sentence. */
    if (pl.playhead - ctx.currentTime > 0.9) pl.playhead = 0;
    const t = Math.max(ctx.currentTime + 0.08, pl.playhead);
    src.start(t);
    pl.playhead = t + audio.duration - 0.015;   // tiny overlap hides the seams
  },
};
