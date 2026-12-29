# CHANGELOG

what changed in the room, newest first. every push to main goes
straight to whoisthemetro.com, so each line here shipped the day
it says it did.

## 2026-12-28 — /dead-air/: mouse look, and voices that come from people

On a computer the first click captures the mouse and it steers the camera, with
a dot in the middle that does the clicking. Esc lets go. Touch keeps dragging.

In the break room every voice now comes from the person's head (HRTF panner),
and a short synthesized room reverb grows with distance, so somebody in the far
corner sounds like it. The desks in a round are in different rooms, so those
voices stay a plain intercom. The radio falls off fast: about 12 dB down in the
middle of the room, over 20 at the far door. Remote streams must ALSO play
through a muted `<audio>` element or Chrome feeds Web Audio silence.

Measured per ear with a real WebRTC call on one machine. Not heard by a person
in a headset yet.

## 2026-12-28 — /dead-air/ goes down: three floors, three new problems

Played by real people and liked, so it is now a shift with three floors. Every
work room has a locked steel door in the back wall. Fix the floor and all three
unlock, the clock stops, and everybody walks down to the same room one floor
deeper, in worse shape. Floor 1: a PC moved to a jack that is still in somebody
else's VLAN. Sub-basement A: a network loop, plus the port BPDU guard killed on
the way. Sub-basement B: an MTU black hole you have to measure, with a dead
clock hiding behind it. Each is a `LV[]` entry that builds its network from the
seed, so it is different every time and nothing extra goes over the wire.

Running out of time offers the same floor again. Anybody in the break room can
take over a job that opens up mid-shift, and coming back under the same name
gives you your old job. The original rogue-router round is still there: press
the Shift button on the break room board. Test mode can start on any floor.

Checked with four tabs on a flat screen, start to win, including a drop-out, a
rejoin, a takeover and a retry, and 3,000 random networks per floor. Not
checked in a headset.

## 2026-12-28 — /dead-air/: a three-player IT escape room

A first playable build at `/dead-air/`: three engineers, fifteen minutes to
air, half a broadcast control room off the network because somebody plugged a
home router in under a desk (a rogue DHCP server). One player is at the broken
workstation, one holds the binder (network plan, patch map, runbooks), one is
at the switch, and nobody can solve it alone. Wrong ports and a switch reload
cost time. Plain static HTML in one file with its own three.js 0.170 from the
CDN, nothing shared with the world's JS, not in sitemap.xml and marked noindex.

Rooms are a four-letter code: one person creates, the others type it in and
meet in a green room to pick jobs. It is peer to peer (PeerJS and its free
public broker, so there is no server of ours and nothing in Supabase), with
voice chat built in over the same connection. WebXR from the page: trigger
clicks, left stick walks, right stick snap-turns, A or X mutes the mic. Test mode
starts short-handed and lets one person hop desks. `?net=local` swaps the
network for a BroadcastChannel so three tabs in one browser can play it.

First headset report, same day: "I'm too small in here." Two causes, both
fixed. The rooms were warehouse-sized (9 m green room, 3.2 m ceilings), now
6.4 m and 2.7 m with the screens brought in to match. And the page trusted the
headset's head height: seated, or with the floor not set, your eyes were at
waist level. It now lifts you to 1.62 m whenever the reported height is not a
believable standing one, the same rule xr.js uses in the world.

Same afternoon, from the headset: the rooms felt empty. The green room is now
a break room with things that work, and what you do in it everybody sees: a
fridge that opens (fart juice, Dave's lunch, the legendary burrito), a
microwave, a coffee maker that is always decaf, a water cooler, a vending
machine that keeps count of the dollars it has eaten, and the last donut. The
radio on the fridge plays the bathroom's loop through the same kind of bad
little speaker, placed in the room so it gets louder as you walk over; it
reads `/assets/audio/muzak/bathroom-loop.mp3` and `/assets/audio/farts/` from
this site, so moving either of those breaks it. The three work rooms got desks'
worth of clutter, racks that blink, and signs.

More than three people can be in a room now. Three take the jobs, everybody
else stays in the break room and sees who is on air and the clock. Voice splits
the same way: a live round only hears itself, the break room only hears the
break room. Jobs are handed back after each round. Also: a ping to the host on
the wrist clock, and only the room you are standing in is drawn.

And a toy: four scoop rackets lying on the table and by the sink, and one
ball. Grip picks a racket up, the scoop catches the ball, a swing or the
trigger sends it. The ball has real bounce off the walls, floor and furniture.
Whoever touched it last runs its physics and tells the rest, so there is one
ball and still no server. Because grip is now for grabbing, mute moved to A
or X.

Then the mood: the building is not well. The break room is lit by one hanging
lamp over the table with a real shadow (a single 512 map, chunky on purpose),
a tube that flickers, dust in the lamp's cone, stained walls and ceiling, a
drag mark across the floor to a door marked SUB-BASEMENT B, and room tone with
the occasional noise from the pipes. Ball sounds are synthesized per surface
and never tuned the same twice. B or Y opens a pocket menu with a height
control, saved per device, because the auto height left a seated player unable
to reach the floor.

Checked with three tabs on a flat screen, start to win, five tabs for the
break room, and three tabs agreeing on where a thrown ball lands. The rackets
have not been held in a real hand yet. NOT yet checked: a
headset, the voice, or the real broker connection. The first session with
three people is that test.

## 2026-12-28 — found by people looking for a mix

Search pass for mixing and mastering. The mix site (its own repo,
`whoisthemetro/mixandmaster`) got a plain-HTML page per service: `/mixing/`,
`/mastering/`, `/production/`, with Los Angeles in the titles, prices, credits
with artist names and common questions. On this side: the homepage's stones are
buttons, which a crawler can't follow, so the footer now carries real links;
the homepage says who Metro is in its title, description and structured data;
`/book/` names itself as the canonical page (it pointed at the book. subdomain,
which is an empty frame around it); the sitemap has the new pages plus `/book/`
and `/3D/`.

## 2026-12-22 — /spark-hub/: a pocket idea catcher

A phone-first page at `/spark-hub/` for catching an idea the moment it hits:
record a tune, add a photo, write a note, then sort those into idea folders so
one idea keeps its images, sounds and notes together. Installable from Chrome
(`manifest.webmanifest` + icons). Plain static HTML in one file, nothing shared
with the world's JS, not in sitemap.xml and marked noindex.

Storage is the Simple Saints Supabase project, in its own `spark_*` tables and
a private `spark-hub` bucket, reached ONLY through the `spark-hub` edge
function (RLS on, no policies). There is no login: each person's ideas hang off
a long random key made on their device, and the "backup link" (`#k=...`) is
that key. The function stores its hash, never the key. Every change is written
to a queue on the device first (IndexedDB) and sent after, so a dead signal
can't lose a recording. Capped at three sets of ideas; it is a private app.

## 2026-12-17 — /work/: the showcase page

A one-page portfolio for creative tech and AI roles, at `/work/`. Black page,
big condensed type, red accent, the `guest@metro` prompt from the world's door.
Three chapters, Videos, Tools and Sites, each project in the same 16:10 frame
with a few plain sentences under it. The WOMAN music video, the Tora's Diner
clip and four Higgsfield shorts play right on the page (web copies in
`work/media/`, ~56 MB all in). Stills and screenshots in `work/img/`. Plain
static HTML, nothing shared with the world's JS. Added to sitemap.xml.

## 2026-12-16 — /box: Mettybox through github.io while the domain is down

whoisthemetro.com lapsed, so box.whoisthemetro.com stopped reaching the Mac.
`/box/` forwards to Mettybox's backup Cloudflare quick tunnel: the Mac writes
the tunnel's current address to `box/where.json` whenever it restarts
(Mettybox repo, `scripts/quicktunnel.sh`), and `box/go.js` reads it.
`/box/<anything>` (share links, `/box/submit`) reaches the same path on the
Mac through the new root `404.html`, which only forwards `/box/` paths.

## 2026-12-04 — the first two-person headset session, and everything it broke

Metro and a friend spent an evening in the room on Quest 3s and came back with
a list: crashes that needed a reload, voice seconds behind, no voice in the
venue or at a cabinet, a silent studio, a radio only one of them could hear,
a view from knee height, a Pong game that threw one of them out. Ten causes,
none of them the one it looked like from inside.

- **The crash was one undeclared variable.** `voice.setSpeakerBath` read
  `ctx.currentTime` in a scope with no `ctx`. It only evaluates that the first
  frame somebody WHO HAS SPOKEN stands on the bathroom tile, and it throws
  from inside the animation callback — and three.js re-arms its loop *after*
  the callback returns, so one throw ends rendering for good. Everyone in the
  room froze the moment a talker walked into the bathroom. `bathloop.js`:
  342 frames in 1.5 s before, **0** after; 325 with the fix.
- **The loop can no longer die.** Everything that isn't drawing sits in one
  `try`, the drawing in another, and a fault is reported once per kind (toast,
  wrist HUD, `diag`). A broken subsystem costs that subsystem. Proven by
  making the cat throw every frame: 338 frames drawn, one report.
- **Voice is WebRTC now.** Each mic is published ONCE to the Cloudflare SFU
  the venue screen-share already uses, and the room pulls it from the edge.
  The old 600 ms base64 chunks over the presence socket stay as the automatic
  fallback (local mode, SFU down) and cover the second the line takes to come
  up. `voiceline.js`, two real browsers through the real SFU on isolated
  channels, first beep in to first beep out: **66 ms live, 766 ms walkie** —
  and the walkie number is a floor, on one machine with a perfect network.
  Mute is `track.enabled`, so it is instant and the line stays up.
- **The venue has voice.** It force-closed the mic on entry and dropped every
  incoming chunk ("sealed: chat only"). It rides its own presence channel, so
  who hears whom is already who is in there. The mic button is back in it.
- **In a headset the mic is OPEN and B/Y is MUTE**, not hold-to-talk. It never
  calls getUserMedia on an undecided permission from inside a session — that
  is the prompt that ejects you — so the flat-screen door still settles it.
- **Eye height.** The rig is lifted until your eyes are at 1.62 m when the
  headset reports a head below 1.40 or above 1.95: seated, a floor set wrong,
  or a reference space with no floor at all (head at 0). A believable height
  is left alone and ducking still ducks. Both stick-clicks re-measure.
- **A headset is LOW_POWER.** Quest reports a fine pointer, so `IS_TOUCH` was
  false and it got the desktop budget: soft shadows, a 12+12 light pool, wall
  art at full rate. `IS_HEADSET` (UA) + `LOW_POWER` in util.js; pool is 6+5.
- **The frame rate is held, resolution gives.** `XRView.requestViewportScale`,
  stepped down fast when the average frame time is over budget (floor 0.55),
  up slowly after a 15 s hold. And it asks for 72 Hz: 72 held beats 90 missed.
- **The studio is on the room's AudioContext.** It opened its own, "riding the
  click that got us here"; a headset arrives off a trigger and a fade, and a
  context born without a gesture is born suspended. One context, one audio
  thread. Both wasm synths still load on it (same module URL, cached).
- **The radio's clock survives a reload.** It was a counter from zero, so
  anyone who refreshed was "stale" to the room and their dial was ignored.
  Wall-clock ms, monotonic, and a newcomer is told the state even when OFF.
  A refused `play()` gets another go on your next tap or trigger.
- **A two-player cabinet heals.** 4 s of silence used to end the seat with no
  way back. 12 s now, traffic re-seats either side into the SAME match, a lone
  player re-offers the seat, and unchanged state/input is no longer re-sent 20
  times a second down the socket everything else shares. V talks at a cabinet.
- Pose and cabinet networking are pumped from the render loop as well as from
  timers — a headset browser may slow a page's timers while it presents.
- `diag` at the computer (and a button in the VR window): frames, both audio
  states, which transport your voice is on, whose line you are receiving.

NOT verified on hardware: everything above was proven headlessly. Open-mic
echo on the Quest's own speakers, whether its second AudioContext really was
suspended, and whether 6+5 lights is the right budget all need a headset.

## 2026-11-13 — song ideas: "Too Good" (56)

- Pinned to the TOP of the list (`TOP` in tracks.js) and is what the page
  opens on. It keeps number 56 — a song's number is its id for files,
  stems, saved loops and links — so `#NN` links now look a song up by
  number instead of by list position.
- New song at the end of the list, from Metro's own bounce (48k/24 WAV).
  Its mp3 lives in R2 at `media.whoisthemetro.com/song-ideas/audio/56.mp3`
  — no supabase write key on this machine — uploaded with a fixed
  `Content-Disposition`, so DOWNLOAD still saves "Metro - Too Good.mp3".
  tracks.js takes an optional 4th field (url) for songs hosted there.
- Stems too (null 19.9 dB, real bass line, no 808 split). stems.py's
  `EXTRA` maps added songs to their masters.

## 2026-10-28 — song ideas: stems, round 2 (clicks out, 808s found)

- Clicks and pops: round 1 let demucs decode mp3 sources itself, and that
  decode drifted (26 ms over 2.5 min on 42). The alignment check only looked
  at the first 40 s, so it passed — and OTHER, rebuilt as mix minus the rest,
  carried doubled hits from the drifted parts. Now every source is decoded
  to a 44.1k float wav first, the lag is measured at the START and the END
  (they must agree), and a song whose parts don't null the mix is held back.
  All 55: lag 0 at both ends, nulls 9–24 dB (42 went 7.9 → 13.6).
- Missing bass: htdemucs learned bass from live bands, so an 808 comes back
  as DRUMS. Where the bass part holds <15% of the low end and drums hold
  2.5x that, everything under 120 Hz moves from drums to bass (zero-phase,
  complementary, so they still sum exactly) and the strip reads LOW END.
  14 songs: 5 8 14 18 21 22 24 28 29 34 40 42 43 47.
- `--shifts 2` on the separation; new files live in R2 under `stems/v2/`,
  so the old set was never overwritten mid-run and nothing serves stale.

## 2026-10-26 — song ideas: STEMS is a real switch

- Tapping STEMS again used to just hide the mixer and leave the song playing
  from the stems file — so a solo or mute you'd set kept going, unseen. Now
  off means OFF: back to the stereo mp3 at the same moment, faders home.
  STEMS lit = you're hearing the parts; unlit = the normal two-track.

## 2026-10-24 — song ideas: stems on all 55

- The other 52 songs ran through `tools/song-ideas/stems.py --upload` in one
  ~hour pass; every song now has a STEMS mixer. 1.7 GB in R2 for the set.
- Only one needed an alignment shift (41, 23 ms — split from an mp3); the
  rest came from WAV masters or mp3 masters identical to the site copy.
- The leakage detector greys out what isn't there: 25 songs have no real
  vocal (they're beats and jams), a handful have no bass or no drums
  (14, 28, 29, 36 are mostly "other").

## 2026-10-24 — song ideas: stems

- **STEMS** opens a four-strip mixer — DRUMS · BASS · VOCALS · OTHER — in the
  waveform's place (the overview strip stays for moving around): a fader
  (-∞ to +6, double-click = unity), SOLO, MUTE and a meter per part. A part
  that's only leakage (rms < -40 dB — e.g. "vocals" on a beat) is struck
  through. Resets on every new song. Built in `song-ideas/mixer.js`.
- **One file, one clock.** The four parts are ONE 8-channel FLAC per song,
  played by the same `<audio>` element as the mp3 — STEMS swaps the source at
  the same moment and a ChannelSplitter pulls it into four stereo pairs, so
  they can't drift the way four streams would. FLAC because it was the only
  8-channel format iPhone Safari plays with every channel intact and in order
  (`tools/song-ideas/fmt/test.html`): AAC 7.1 drops a channel as LFE and
  iPhone reorders it; octagonal AAC works in Chrome but not on iPhone; Opus
  won't play there in any container.
- **At unity it IS the song.** `tools/song-ideas/stems.py` runs Demucs
  (htdemucs_ft, M1 GPU, ~0.5x realtime), cross-correlates the parts against
  the site mp3 to find the offset (mp3 sources arrive ~25 ms late from decoder
  padding; WAV masters 0), cuts to the mp3's exact length, and rebuilds OTHER
  as mix − drums − bass − vocals — htdemucs_ft is four specialist models and
  their parts only nulled the mix by 10–23 dB. After: ~80 dB, and in the
  browser stems-at-unity measure within 0.1 dB of the mp3 at the same spot.
- **Hosted on R2.** The packed files are ~2 Mbps (38 MB for 2½ minutes), past
  the `demos` bucket's 25 MB cap and Supabase's 50 MB one, so they live in the
  `metro-media` R2 bucket at **media.whoisthemetro.com** (custom domain, CORS
  for whoisthemetro.com / songs. / localhost:8123, Range works). Uploaded by
  `tools/song-ideas/r2put.sh`; the Cloudflare token is in
  `~/.config/metro/cloudflare.env`. Pilot songs live: 17, 38, 42.
- **Song links:** `…/song-ideas/#17` opens on song 17; songs.whoisthemetro.com
  passes the `#` through to the player.

## 2026-10-24 — song ideas: shuffle

- **SHUF** (or S) beside NEXT, with its own lamp. It's a shuffled DECK, not a
  dice roll: every song plays once before any comes round again (tested: 55
  NEXTs, 55 different songs), and PREV walks back through what actually played
  instead of to the song numbered one lower. Picking a song from the list
  counts as dealt. Remembered between visits; with shuffle on, the page opens
  on a random song.

## 2026-10-23 — song ideas: the visuals take the whole console, and hear three bands

- **VIS covers the player** instead of pushing it down: `#vis` is absolute over
  the whole `.player`, the corner brackets stay on top to frame it, and a tap
  ANYWHERE puts the player back. Two small buttons survive in the corner —
  › next look, ⛶ full screen. Full screen drops the panel's backdrop-filter
  while it's up, because a backdrop-filter makes its element the containing
  block for `position: fixed` children and kept the "full screen" in the box.
- **Low / mid / high** (1024-pt FFT at 48k, ~47 Hz a bin: 45–280 Hz,
  280 Hz–4 kHz, 4–15 kHz), each normalised against its own recent average so a
  quiet song moves as much as a loud one, each with a hit envelope. LOWS kick
  the zoom and pulse the shapes, MIDS drive spin speed, line weight and
  amplitude, HIGHS race the hue and throw sparks.
- The kick flash fires only on the frame a kick arrives: drawn every frame it
  went round the feedback loop and flooded the screen cyan.

## 2026-10-23 — song ideas: the console stays put

- The player is `position: sticky` at the top edge; the catalog scrolls up
  underneath it (the panel went more opaque, 0.88, with a heavier blur, so
  rows passing under it read as glass rather than as clutter).
- Phone layout tightened so the pinned panel costs ~46% of the screen, not
  60%: the transport row no longer wraps LOOP onto its own line, AUTO LVL sits
  beside the gain readout, and the wave is 84 px tall.

## 2026-10-23 — song ideas: its own address, and a link preview worth sending

- **songs.whoisthemetro.com** — a separate repo (`whoisthemetro/songs`), because
  a Pages repo gets one custom domain and this one has whoisthemetro.com. Its
  page is a full-window iframe of /song-ideas/, so the player still lives in
  exactly one place. DNS is Cloudflare (the domain is only REGISTERED at
  Namecheap): CNAME `songs` → `whoisthemetro.github.io`, grey cloud, and
  GitHub's certificate needed the domain detached and re-attached to issue.
- **Link preview**: Open Graph + twitter tags on both pages, pointing at
  `song-ideas/card.jpg` — 1200x630, the real Star Nest shader behind a console
  panel with a real waveform (track 17) and an amber loop on it. Plus an icon:
  an event horizon with an amber accretion line (`apple-touch-icon.png`,
  `favicon.png`). Rendered from `tools/song-ideas/card.html` by `card.js`;
  `bg.js` grew `BG_MAXW`/`BG_TIME` so a still can be sharp and repeatable.

## 2026-10-23 — song ideas: the player becomes a console

- Restyled to sit in the Star Nest instead of on top of it: dark smoked glass
  (backdrop blur), hairline borders, corner brackets, Share Tech Mono
  throughout. Cyan is the system, AMBER is anything you set (the loop, the
  unity tick, DOWNLOAD), red only ever appears at the top of the meter.
- A status strip of lamps — PWR, SIG (breathes with the music), LOOP (amber,
  blinking while it's looping), A-LVL (lit when auto level is actually lifting
  this song) — plus CH nn/55 and a MET clock counting since you opened it.
- The readout: track, a big T+ clock to tenths, a 24-segment level meter with
  peak hold (time-domain RMS — frequency bytes are dB and would sit pinned),
  and a telemetry line: lift, gain, loop points, zoom.
- Waveform and overview repainted to match: cyan-white played, steel unplayed,
  amber loop and flags, a glow on the playhead. Buttons read PREV / PLAY / NEXT.

## 2026-10-23 — song ideas: just the player, floating in Star Nest

- The SONG IDEAS banner, the keyboard-hint line and the EMAIL METRO link are
  gone; the page is the player and nothing else.
- The background is **Star Nest** by Pablo Roman Andrioli (Shadertoy, MIT),
  run unmodified in `song-ideas/bg.js` with `iMouse` pinned to zero. It's
  20 volume steps x 17 folds per pixel, so it renders at most 760 px wide
  (420 on touch) and is stretched to the window, steps at ~30 fps, and stops
  while the tab is hidden or the visualizer is full screen. No WebGL = black.

## 2026-10-23 — song ideas: a visualizer, and the waveform stops going missing

- **VIS** (or V) opens a Winamp/MilkDrop-style visualizer above the waveform
  (`song-ideas/vis.js`). It's a feedback loop: each frame the last one is drawn
  back zoomed, turned, faded and hue-shifted, and the music goes on top — six
  looks (tunnel, spiral, kaleido, ripple, nebula, stargate), tap for the next,
  and it wanders on its own every 24 s. Double-click or ⛶ for full screen: the
  real Fullscreen API where there is one, a fixed overlay everywhere (iPhone
  Safari only fullscreens `<video>`). It listens BEFORE the volume, so turning
  down doesn't dim the picture, and breathes by itself while paused.
  Shapes size off the shorter side so a phone held upright doesn't crop them.
- **Missing waveform**: the case actually seen was the local preview server
  dying under a page that kept playing (the audio is on Supabase, the peaks
  were on localhost) — but the live page had the same shape of bug: one failed
  peaks request and the song stayed blank. Peaks now retry with backoff, show
  "LOADING WAVEFORM…" instead of nothing, a NaN/Infinity `audio.duration` falls
  back to the list's length (Infinity also hung the ruler loop), and the draw
  loop survives a thrown frame instead of stopping for good.
- **The A/B row is gone** — nudge arrows, times, SET and CLEAR. The loop is
  something you SEE and drag on the waveform, so exact numbers were clutter;
  LOOP turns it on and off. (I / O still set A / B at the playhead from the
  keyboard.)
- Asset URLs carry `?v=4` so a cached old script can't sit under a new page.

## 2026-10-16 — song ideas: a waveform you can loop, and a download button

- **The seek bar is a waveform now** (`song-ideas/player.js`, split out of the
  inline script). Tap to jump, drag across it to mark a loop, drag the A/B flags
  to move them. Zoom with − / + (or pinch on a trackpad) down to two seconds
  across; the strip underneath is the whole song, and dragging it moves the view.
- **Fine control**: ‹ › beside A and B move a point 10 ms per tap and speed up
  when held. On release you HEAR the result — A plays from A, B plays the last
  two seconds into the turnaround. I / O set A / B at the playhead, L loops,
  SPACE plays. LOOP with no region repeats the whole song.
- **Each song remembers its own loop** (localStorage), so a section marked at
  home is still marked at the client's.
- The loop is checked every frame and jumps on CROSSING B, not on being past
  it, so clicking after B still plays from there. It's a seek, so there may be a
  hair of a gap at the turnaround.
- Waveforms are `song-ideas/peaks/NN.bin`, one byte per 1/50 s (~8 KB a song,
  fetched per song), built by `tools/song-ideas/peaks.py` — peak/RMS blend,
  per-track normalize, gamma, because a raw peak envelope of a master is a brick.
- **DOWNLOAD** links the song with Supabase's `?download=` param, which answers
  with `content-disposition: attachment` — a real download, named
  "Metro - Title.mp3", with no fetch-into-memory first.

## 2026-10-16 — song ideas: quiet songs come up, and a volume that goes past zero

- **Auto level** on /song-ideas/. Every 320k mp3 was measured (ffmpeg
  `ebur128`, integrated LUFS — stored per track in `tracks.js`) and anything
  quieter than -12 LUFS gets lifted up to it, capped at +12 dB. Loud songs are
  never turned DOWN; a lift is the only direction. A limiter at the end of the
  chain (-1 dB, 20:1) catches the peaks a lift pushes over. It's a toggle, and
  the choice is remembered.
- **Volume slider, -40 to +12 dB**, with a tick at unity; double-click snaps it
  back to 0 dB. Remembered between visits.
- Both ride Web Audio (`MediaElementSource` → lift → volume → limiter), which
  needs `crossorigin="anonymous"` on the `<audio>` — Supabase storage sends
  `access-control-allow-origin: *`, so the graph isn't tainted.
- PLAY after a PAUSE now resumes instead of restarting the song from the top.

## 2026-10-13 — one film at a time, and the furniture gets out of the way

- **Only one video runs now.** Starting a film closes whatever was playing and
  puts that card back to its poster — the player is DESTROYED, not paused, so
  a film you have moved on from stops costing anything at all. Escape closes
  the one that is running.
- That needs the **IFrame Player API** (a plain `<iframe>` cannot be told to
  stop from outside), and it is fetched on the **first click, never on load** —
  the page is still ~10 requests until somebody asks for a film. If the API
  can't be fetched, `playFlat()` drops a normal embed in and the page carries
  on without the extras.
- **Why YouTube's furniture was sticking around**: the player keeps its title
  bar and controls up while it is the FOCUSED element, and clicking elsewhere
  on a page does not take focus off an iframe by itself. It does now — focus
  is handed back on `pointerdown` anywhere outside the card, and again right
  after the player reports ready. That is the whole of what a page is allowed
  to do about someone else's document on someone else's origin.
- Also `iv_load_policy=3` (no annotation cards over the picture) and autoplay
  driven through `onReady -> playVideo()`, which actually starts rather than
  hoping the iframe's `autoplay=1` survives Chrome's gesture rules.
- **What could NOT be fixed, and why it was worth proving**: YouTube shows its
  controls for about three seconds when playback starts, and there is no
  parameter for that timer. The clever-looking way round — start the film
  behind the poster, let the chrome expire, then `seekTo(0)` and reveal — was
  built and tested, and **seeking brings the entire bar straight back**. The
  only remaining way to have zero chrome is to stop using YouTube and serve
  the files ourselves, the way the garden serves its audio.
- Renamed the handler off `open()`: a top-level `function open()` in a classic
  script REPLACES `window.open`, and the YouTube API is third-party code
  sharing that global.

## 2026-10-13 — /3D/ joins the rest of the site

The reel page was built elsewhere and looked it. Restyled to the room's own
language, and made a great deal lighter on the way.

- **The tell was one line of CSS**: it had redefined `--amber` as `#35d7ff`.
  The single colour the whole site is built on had been swapped for its
  opposite, which is why nothing about the page felt like Metro however good
  the content was. It now uses the real tokens from `assets/css/room.css` —
  amber `#ffb347`, neon `#ff4d2e`, `--ink`/`--dim`/`--panel`/`--line` — plus
  the login line's green `#7ec97e`.
- Arial out, the room's three faces in: **Archivo** for text, **Six Caps**
  for the shouting, **Caveat** for the sign. Same Google Fonts request the
  world makes, so arriving from `/metroworld/` they are already cached.
- **It wears the actual door sign.** `title.js`'s recipe is ported inline —
  the Balatro shader (2 KB) on a WebGL canvas, the Caveat letters at their own
  angles, `source-in` to keep the colour inside the ink, and the same glow
  filter. The letter angles matter: M -4 deg, E +2, T -2, R +3, O -3, 190px,
  10px apart. Retyping METRO in Caveat does not give you the sign.
- The sign only animates while it is ON SCREEN (IntersectionObserver). A
  portfolio is a scrolling document and a shader running under the footer is
  somebody's battery for nothing. No WebGL falls back to the word in amber.
- Dot grid out, the room's light in: warm radial pools and a 3px scanline.
- **Eleven YouTube embeds became eleven posters.** Each card is a thumbnail
  and only becomes a player when clicked — the same bargain the room makes
  everywhere else. Measured, same machine, same viewport:
  **147 requests / 13.12 MB / 11 players on load  ->  10 requests / 0.31 MB /
  0 players.** Scrolling the whole page and loading every poster still only
  reaches 18 requests and 0.66 MB. maxresdefault with an hqdefault fallback;
  all 11 verified 200.
- Favicon redrawn from the real Caveat M (outlines, fitted inside the tile so
  the glyph's overshoot can't clip), amber-to-neon. The social card was a
  screenshot of the old cyan page — rebuilt around the live sign, quantized to
  256 colours (388 KB -> 166 KB, 0.40% mean colour error) and bumped to `?v=3`
  so the platforms re-scrape.
- Every word of copy, every video, both link lists and all the meta kept.
- **Then cut back, same day, on Metro's call.** The hero headline, the intro
  line and both buttons are gone; the fartGOD film moves to the middle of the
  page directly under VISUALIZATION ARTIST, capped at 820px so it reads rather
  than stretches. The bio section is gone entirely (and the nav's `#bio` link
  with it — a nav item that scrolls nowhere is worse than no nav item). The
  "Selected work." heading is gone; the small PORTFOLIO marker stays, because
  the grid still needs saying what it is.
- The `guest@metro:~$ ./reel --play` line survived the cut and moved under the
  sub, centred, where it now reads as a caption into the film.
- Want (Club) 1.0 added to the grid, second, beside the other Business Trip
  film. Title taken from YouTube's oEmbed rather than invented, and the card
  numbers renumber themselves off the array index.
- Every rule those blocks used went with them — `h1`, `.intro`, `.actions`,
  `.btn`/`.primary`/`.ghost`, all of `.bio`, `.hero-grid` and their two mobile
  overrides. Dead CSS is a trap for whoever reads this next.

## 2026-10-12 — a tower diorama

- Made the destination tower the homepage and moved the interactive world to
  `/metroworld/`. Preserved legacy room/admin/moderation links, kept world assets
  rooted at the same URLs, and redirected the old `/tower/` address home.
- Four original pixel-art arcade fighters dance among the ruins and at the
  foreground edges, with eight-frame loops and depth-matched camera movement.
- Cursor movement gently steers the tower scene, with separate sky, terrain,
  ruins, and ember layers moving at different depths. The camera eases back
  to center when the pointer leaves; touch selection and reduced motion remain supported.

## 2026-10-11 — a retro destiny tower

- Replaced the short soundtrack with Metro's longer `MK Website2` arrangement,
  retaining continuous looping, mute, and stop-on-exit behavior.
- Removed the soundtrack's leading silent padding and blended the loop join;
  continuous audio-buffer playback eliminates the MP3 player's restart gap.
- Added Metro's supplied music loop to the tower, with a mute control and
  immediate stop when entering a destination. Playback starts on interaction
  where browsers block automatic audio.
- The tower starts at the bottom with Interactive World, then climbs through
  the destinations. Mouse-wheel and vertical touch swipes move the selection.
- Rebuilt `/tower/` with a narrow weathered stone stack, pixel-art destination
  portraits, a slowly swirling low-resolution sky, rocky terrain, leaning
  ruins, and drifting embers. Animation respects reduced-motion preferences.
- Kept full-plate touch and keyboard selection with an explicit entry link.

## 2026-10-09 — add the Song Ideas listening room

- Added a standalone `/song-ideas/` route with the 55-track Show Clients
  playlist, client-side search, original playlist ordering, durations, and a
  direct email call to action.
- Kept audio previews intentionally unavailable until approved hosted preview
  files exist, so unpublished masters cannot be exposed from the public site.
- Styled the route as a compact green-phosphor terminal rather than adding it
  to the 3D world, keeping it fast and directly shareable.

## 2026-09-28 — the mic is settled before the headset, not inside it

Holding B/Y in a session was the FIRST time anything asked for the microphone.
A permission prompt is DOM, and a headset browser cannot draw one inside an
immersive session — so Quest ends the session to ask it. You allowed the mic,
and then had to walk back into VR. That was the whole bug: not a permission
failure, a *timing* one.

- **`voice.micPermission()`** asks the browser what it already decided, via the
  Permissions API, WITHOUT prompting. Safari does not implement the query for
  the mic, so `"unknown"` is returned and treated exactly like `"prompt"` — ask
  on the flat screen and find out.
- **`voice.primeMic()`** opens the mic purely to get the ANSWER and stops the
  tracks again immediately. Entering VR must not light the recording indicator
  for someone who never speaks; the mic still opens for real on the first press
  to talk, exactly as it does on a flat screen. The only thing this buys is
  that the *asking* already happened.
- **The VR door does it, and it costs one extra tap — once, ever.** It has to:
  `requestSession` needs fresh user activation and awaiting a permission prompt
  spends it, so starting the session in the same click would fail with
  "requires user activation" — a worse bug than the one being fixed. So the
  first tap asks and relabels (`[ mic ready — enter vr ]` / `[ no mic — enter
  vr ]`), and the second tap goes in. Permission persists per-origin, so a
  returning visitor is back to a single tap.
- Already granted: no prompt, and `prime()` is fired WITHOUT `await` so the
  activation survives into `requestSession` on the same click. Already denied:
  no pointless prompt at all, VR just starts without voice, and the wrist says
  `voice off — the mic was blocked` a moment after you arrive — silence is the
  one failure nobody can diagnose from inside a headset.
- The in-session failure note changed from "the mic said no" to "mic blocked —
  allow it outside vr", which at least says what to do about it.

Nothing changes on a flat screen: `showButton` never runs without WebXR, so
nothing ever calls either new function there.

New smoke: `~/metro-smoke/vrmic.js` fakes an XR browser and stubs
`permissions.query` / `getUserMedia` to drive all three states. It asserts the
ORDER, which is the actual contract — `requestSession` must not be reached
while a prompt is open, and must be reached on the tap after it. (Note for
whoever extends it: `page.click("#vr-btn")` silently misses in the headless
layout; dispatch `.click()` in the page instead.)

## 2026-09-18 — the door admits when it didn't start

Reported as "stuck on the loading message, even in incognito". The site was
up — verified three ways — but the failure it describes is real and the page
had no way to report it.

- **`new THREE.WebGLRenderer()` was the first unguarded thing in the boot**
  (main.js, ~line 111). A browser that won't hand out a WebGL context throws
  there, which kills the whole module before it writes a single line of
  loading text. The door then reads **"waking the room" forever**, because
  that string is the hard-coded default in index.html and nothing was ever
  alive to replace it. No error, no timeout, no clue. Incognito behaves
  identically — there is no service worker here, and a private window shares
  the same GPU process.
- The report has to come from **outside the module**, since the module is the
  thing that died. `index.html` now carries a small inline watchdog, declared
  ahead of the module: it remembers the first boot line, listens for `error`
  and `unhandledrejection`, and after 12 s — if the text still hasn't moved
  and the boot isn't `done` — says so, names 3D/hardware acceleration when
  there's no WebGL, and prints the underlying error.
- main.js guards the constructor too, so the reason is specific rather than a
  raw three.js message, and a **`webglcontextlost`** listener now covers a
  context that dies *after* a good start (driver reset, laptop waking, another
  tab taking the GPU) — which used to just freeze the room.
- **Test the whole fallback chain, not the first two links.** The first
  no-WebGL simulation didn't fire at all: three.js asks for `webgl2`, then
  `webgl`, then **`experimental-webgl`**, and blocking only the first two left
  it running happily on the third. The same blind spot was in the watchdog's
  own capability check, which would have called a browser 3D-less that can
  actually run the room. Both now test all three, in three.js's order.
- Verified both paths: a normal load still reaches `ready` and enters, and a
  context-less one now shows "the room didn't start" with the reason.

## 2026-08-30 — month plate doorway alignment

- Shifted only the west-wall month scroller 0.4 m to the arcade doorway's
  actual centerline. The back and east plates remain centered on their own
  walls.
- The three placements now use explicit wall/doorway anchors: back and east
  use their true wall midpoint; west uses the arcade opening's midpoint.

## 2026-08-30 — legible PS1 screens

- PS1 mode now renders at a slightly denser 480px internal width instead of
  320px. The room remains deliberately chunky, but the ultrawide has enough
  real display pixels for its text to resolve.
- The ultrawide's canvas uses nearest sampling without mipmaps and larger,
  higher-contrast UI type, keeping the local-access, radar, desktop, and DAW
  screens sharp inside the PS1 display treatment.

## 2026-08-30 — desk mouse screen scenes

- Clicking the desk trackball now cycles the ultrawide's local animated idle
  screen: the Metro DAW session, late-night local access, weather radar, VHS
  archive, a fake desktop, and a music visualizer.
- The trackball changes only the current visitor's canvas texture. The monitor
  itself still opens METRO OS; it is not repurposed as a button.

## 2026-08-30 — cat volume

- Admin mode now reveals a CAT VOL slider beneath Shartacus's HUD status. It
  is deliberately absent from the normal visitor UI and remembers the level
  on Metro's browser.
- Shartacus now starts at 12% of the previous level. The automatic 100% value
  written by the first version of the control is migrated down as well; a level
  is only preserved after Metro actually moves the slider.
- The slider controls every meow, purr, and hiss through one shared, smoothed
  gain, whether a sound uses the recorded cat clips or the synthesised fallback.

## 2026-08-29 — optional PS1 lens

- Added a local, persistent PS1-mode toggle: press \`P\` on desktop or use the
  small PS1 switch in the HUD. It starts off and affects only the current
  visitor's display.
- PS1 mode renders the existing room into a lower-resolution display buffer,
  adds a stable four-pixel dither and restrained colour treatment, then brings
  the existing scene fog closer and cooler. It gives the room the rough PS1
  read without replacing GLB or canvas-authored materials.
- Trinity's prerecorded takes now gain their own PS1 speaker treatment with
  a voice-only 310–3600 Hz band and a gentle amplitude stair-step. The setting
  changes active takes live and never reaches room audio, music, voice chat,
  or instruments.
- The room returns exactly to its normal renderer and fog values when toggled
  off. Resizing keeps the effect at the same display scale.
- The mobile HUD control now listens to the real pointer-up gesture rather
  than relying on a synthetic click that touch-action:none can suppress.
  The switch is therefore usable on touch devices and cannot leak its tap into
  the room below it.

## 2026-08-29 — Clouds reverb on the bedroom mixer


- The bedroom desk mixer now has a focused `CLOUDS · INSTRUMENT FX` section with
  the first Clouds Blend controls: independent `DRY/WET` and `REVERB` values.
  They are local to the visitor, matching the existing channel faders.
- The controls drive the existing Mutable Instruments Clouds audio worklet on
  independent Plaits and guitar inserts with the same control state. The guitar
  keeps its own pedals and bus level before it enters Clouds; drums, room tone,
  and every other bedroom sound stay dry.
- `DENSITY` is exposed separately and rests at 50%; moving either way adds
  Clouds grains.
- The other Clouds controls remain deliberately fixed: this is a first-mode
  Blend control for the bedroom instruments, not a duplicate of the studio's full
  granular processor.

## 2026-08-28 — desk layout controls

- Layout mode now has independent width controls: `[` / `,` narrow the selected object along its X axis and `]` / `.` widen it; hold Shift for 1% steps. `+` / `-` still resize the whole object proportionally in more visible 10% steps. The selected item now reports its X/Y/Z scale after each resize.
- The D-Box loader preserves its authored green `Inner Buttons.001` emissive material, set to an intensity that remains visible under the bedroom's low lighting.
- Scale is now saved as X/Y/Z values, so a deliberately skinnier desk persists instead of being flattened back to one uniform scale. Existing saved layouts with the old scalar size remain compatible.
- Every desktop item remains an independent layout handle. The synth button and its panel now select the complete `midikeys` instrument, keeping the chassis, keybed, button and panel together when moved or resized. The D-Box selected-item hint now explicitly shows the resize controls.

## 2026-08-28 — Metro's D-Box

- Replaced the procedural D-Box under the bedroom ultrawide with Metro's detailed D-BOX model.
- Preserved the model's proportions and front-panel orientation, fitting it as a 0.48 x 0.042 x 0.176 m rack unit with its controls facing the chair. The monitor now rests at its actual top height rather than floating at the old placeholder's taller height.
- The updated 305 KB GLB validates cleanly, preserves the Blender-authored 3.196 emissive strength, strips transmission and clearcoat at runtime, and keeps the existing `#admin` layout handle (`interface`) for moving or rotating it.

## 2026-08-28 — Metro's Mac Studio

- Replaced the procedural Mac Studio on the bedroom desk with Metro's model,
  fitted uniformly to the original 0.20 x 0.20 m desk footprint.
- The supplied GLB contained the desk it was built on as well as the computer.
  The site asset retains only the Mac Studio and status light: 4.9 MB becomes
  30 KB, with the accidental wood texture and extra desk geometry removed.
- The light is on the source model's local -X side. The loader turns it 90° so
  the white light faces the chair (+Z), then keeps the existing mac layout
  handle and computer click target.

## 2026-08-27 — the real Apollo Twin

- Replaced the two-piece procedural Apollo Twin on the bedroom rack with the
  detailed Apollo Twin USB GLB. Its exported 0.165 x 0.064 x 0.156 m bounds
  are already almost identical to the old 0.160 x 0.065 x 0.150 m stand-in, so
  the loader uses one uniform footprint fit, centres the source pivot and puts
  its lowest point on the rack top.
- The old geometry remains until the GLB has loaded and warmed successfully,
  then swaps out without moving the rack or radio. The clean apollo mount is
  also exposed to #admin + L for later placement tweaks. The editor now labels all
  three axes: Q/E rotates Y, Z/N rotates X, and J/K rotates Z; Shift makes
  any of those a fine adjustment.
- Processed the source through deduplication, pruning, 512 px texture resizing,
  WebP conversion and conservative mesh simplification: 7.86 MB / 160k
  triangles became 2.79 MB / 76k triangles without adding a runtime decoder.
- Model credit: [Apollo Twin USB](https://sketchfab.com/3d-models/apollo-twin-usb-01ed1cc21e94419697c2a54493315ab0)
  by [bangviet](https://sketchfab.com/bangviet), used under
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## 2026-08-27 — Metro's desk moves in

- The procedural bedroom desk has been replaced with Metro's own Blender
  model. It is turned and fitted on load to the room's existing 1.90 x 0.78 x
  0.74 m envelope, so the computer, mixer, keyboard and the rest of the rig
  keep their carefully placed positions.
- The model's exported dimensions were about 2.00 x 0.99 x 1.02 m. The fit is
  deliberately isolated inside a floor-centred outer group, which leaves the
  admin layout editor a clean movable handle instead of baking corrective
  transforms into every later adjustment.
- `#admin` + L can select the desk shell as `desk`. Moving or resizing it
  does not drag the equipment with it; every loose desk item keeps its own
  existing layout handle, making it possible to fit the furniture underneath
  the rig.
- The old procedural top and legs remain as a load-failure fallback and leave
  the scene only after the GLB has loaded and warmed successfully.
- Blender correctly baked Metro's procedural wood to a 2048 px image but
  repeatedly omitted that image from the GLB. The site now loads the verified
  bake directly, reduced to a 512 px WebP, and maps it through the tabletop's
  exported UVs. The model keeps its black legs instead of inheriting the
  export's gray fallback material.

## 2026-08-25 — one panel, three shapes

Reported as: "the synth and guitar panels are still way too small on mobile,
and in landscape everything is super squished."

**Measured first, because "squished" turned out to be two different faults.**
On a 390x844 phone the sheet used **37% of the screen** and drew a knob at
**31 css px**. Turned sideways it was worse than small: the panel came out
455 css px tall in a 390 px viewport and the keybed added 211 more, so 672 px
of sheet was crammed into 390 px of screen and the panel's top edge sat at
**y = -290**. The header, the engine block and every knob readout were off the
top of the screen. Nothing was squished; two thirds of it was simply not
there.

- **A 1024x560 canvas is a landscape shape, and a phone is not.** Both panels
  now have THREE layouts and one drawing: `wide` 1024x560 (the panel in the
  room, unchanged and pixel-identical), `tall` 720x1190 for a phone held
  upright, `short` 1500x430 for one on its side. `layout(mode)` is the only
  place any of the geometry lives, so a mode cannot be drawn somewhere its hit
  test isn't.
- **The trick is that a control's on-screen size is (its canvas size / the
  canvas WIDTH) x the css width.** So making the canvas NARROWER makes
  everything on it bigger, and making it WIDER lets a knob grow without
  costing height. `tall` is 720 wide for the first reason — three knobs across
  where the wide layout has five, two stepper cells where it has four. `short`
  is 1500 wide for the second: the same knob is 65 css px on a landscape phone
  and would be 45 at the wide layout's proportions.
- Measured after: **knob 31 -> 67 css px in portrait, 31 -> 65 in landscape**,
  and a stepper's −/+ went 21 -> 39. The sheet uses 86% of the screen in
  portrait and 85% in landscape, with **nothing off-screen in either**.
- **The CSS was only ever a rule about width.** `width: 100%` says nothing
  about height, which is why landscape overflowed. The width is now capped by
  the height we're willing to spend — `min(100%, var(--sheet-h) * aspect)` —
  so neither dimension can run away. Portrait deliberately sets `--sheet-h`
  high, high enough that width is the binding constraint, because in portrait
  using the full width is the entire point.
- **Turning the phone re-lays it out live.** A rotation fires `resize`, not
  anything panel-shaped, and `visualViewport`'s resize is the one that moves
  when browser chrome slides away — both are listened for. The canvas
  reshapes, the keybed swaps to its short canvas, and a tap afterwards lands
  where the new drawing says it does.
- **Type now scales off geometry** (`panel-kit.js`), never off a per-panel
  constant: a knob's label is sized from its radius, a cell's from its height.
  The coefficients are chosen so the wide layout lands exactly on its existing
  hand-tuned numbers — at radius 42 it still returns 16 — so the panel in the
  room is byte-for-byte what it was. Without this, three layouts would have
  needed three tables of font sizes and they would have drifted in a week.
- `knobReach(rad)` replaces layouts each re-deriving `drawKnob`'s internals
  and guessing a margin, which is how the wide panel's labels once ended up
  four pixels above the strip below them.
- **`centres()` was publishing controls that don't exist**: it emitted
  `arpUp`/`arpDown` for ARP and HOLD, which are toggles with no minus and no
  plus. A map with roads on it that aren't there. Toggles now publish only
  their own centre.

Three new checks, all cheap enough to run every time (`~/metro-smoke/`):
`panelfit.mjs` proves no layout's last element falls outside its canvas,
`panelsize.mjs` prints what every control actually measures on screen per
mode, and `panelagree.mjs` asks `hit()` what is at each of `centres()`'
coordinates in all six layouts — **99 probes, 0 mismatches**. `rotate.js`
turns the phone with the panel open and taps afterwards. That last one is the
one that would have caught a stale mode, which is a panel whose buttons have
all moved and whose hit test hasn't.

## 2026-08-25 — the instruments belong to the room

Reported as: "when I play the keyboard on my phone it's a different sound on my
computer, and vice versa. Same with the guitar."

- **BOTH PANELS ARE SHARED STATE NOW.** They were per-browser — your engine,
  your knobs, your models, in your own localStorage — so the keyboard sounded
  like one thing on a phone and another on the desktop beside it, and two
  people in the room at once were playing two different instruments while
  hearing each other's notes. The keyboard by the window is ONE keyboard.
  Two paths, answering two different questions: a presence `panel` act for
  what everyone in the room hears right now, and a room flag (`plaits`,
  `rings`) for what the instrument is set to when you arrive tomorrow. Same
  shape as the radio.
- **ARP and HOLD deliberately do not travel**, and the reason is stronger than
  "performance state" (which is why they aren't *saved*). An arp SENDS NOTES.
  Sync the switch and every client starts its own arpeggiator running its own
  copy of the chord and broadcasting it — the same pattern played N times
  slightly out of phase, worse with every person who walks in. One hand drives
  it; everyone hears the notes it already sends.
- Two details that matter: `applyPanelState` **merges rather than replaces**,
  so a payload from an older build can't blank a key this one has; and there's
  a re-entry guard around the apply, because applying a remote change calls the
  same `dirty()` that broadcasts and two browsers would otherwise hand one knob
  back and forth forever. A released knob now commits through `dirty()` instead
  of `saveState()` — `saveState` alone only ever reached this browser, which is
  why drags would have been the one gesture that didn't sync.
- `set_room_flag` learns the two new keys (site.sql + applied live). They're
  shared toys like the lava lamp, not furniture like `layout`, so no passphrase.
- **The RINGS panel is 1024×560, the same shape as PLAITS.** It was 480 on the
  theory that a panel should be sized to its contents rather than to its
  sibling — a good rule applied to the wrong measurement. Both panels are drawn
  to fit the WIDTH of whatever shows them, so height isn't spare room, it's
  SCALE: at 480 it rendered 183 css px tall on a 390 px phone against Plaits'
  213, and every knob, button and word came out 14% smaller. That was
  "squished". The extra 80 px goes into the gaps (four blocks here against
  Plaits' five, so each gets more air), not pooled under the last row.
- **The pedals start OFF**, all six. The first note anyone ever played here
  arrived through chorus, delay and reverb nobody had chosen. Both instruments
  have a real Mutable module in them now and want to be heard as themselves;
  Clouds is the intended replacement for this row and isn't wired to the room
  yet. The reset is a **version stamp**, not just a changed default — everyone
  who has been here has `"1"` saved for all six, so flipping the default alone
  would have changed nothing for a single existing visitor.
- **The gold record is gone** from the east wall by the entry door: the prop,
  the `progress.js` reward that placed it, and the 58 cm no-post rect it
  reserved. That wall is short on postable area, so the space goes back to
  notes. Anyone who already earned it keeps `"gold"` in their unlocked list;
  nothing looks it up any more, so it reads as a no-op rather than an error.
- **The cat is half as loud** — one `MEOW_LEVEL`, applied on every path out of
  `meow()`, sample and synthesised alike. She's the most frequent sound in the
  room by a distance and was also the loudest thing in it.

**Harness note, because it cost a detour.** The two-tab sync test showed
*nothing* on BroadcastChannel and neither tab followed the other — and the
reason was the test, not the code: `window.METRO_CONFIG = {}` via
`evaluateOnNewDocument` does NOT force local mode, because config.js assigns
`METRO_CONFIG` unconditionally and runs afterwards. Both tabs were talking to
the **live database**. The form that holds is a property whose setter swallows
the write. Any test that writes should assert `store.mode === "local"` first.
(And rAF doesn't fire in a backgrounded tab, so a two-page test must not await
one in the page that isn't in front.)

## 2026-08-25 — one octave, one tempo, one row of knobs

Seven things off one list, and two of them were bugs hiding behind the
cosmetics.

- **The phone keybed is ONE OCTAVE, C to C.** It was a flat ten keys, which is
  a number with no musical meaning: in major it ran C D E F G A B C D E, so the
  row stopped in the middle of the second octave and the two ends didn't
  rhyme. It now draws `SCALES[scale].length + 1` — eight for major, six for
  pentatonic, thirteen for chromatic — and the OCTAVE stepper is what moves you
  between them.
- **And the fix had never landed.** `main.js` had grown a `keys.count()` for
  exactly this and `panel-sheet.js` was still on a hardcoded `SHEET_KEYS = 10`,
  so the count function was correct and nothing called it. Worth writing down
  because of how it was found: the harness said `countFn: 8` and the screenshot
  showed ten keys, and the temptation was to explain away the screenshot as a
  stale cache. **The screenshot was right.** Verified now through the sheet's
  own tap path — step the SCALE stepper six times and count runs of key-white
  in the canvas — so it proves the repaint, not just the arithmetic. 18/18.
- **ARP and HOLD are no longer saved.** They were in the same blob as the
  engine and the knobs, so coming back tomorrow meant an arpeggiator already
  running and a chord already latched — a room playing itself at you. They're
  performance state, not a preset: `saveState` strips them and `loadState`
  forces them false. Everything else about your sound persists exactly as
  before.
- **Tempo is the ROOM's.** `applyRoomTempo()` drives `setDelayTempo` from the
  panel's bpm, so the keyboard's delay and the guitar's delay are always on the
  same clock — and it's called at boot as well, so the delays start on your
  tempo rather than a default. Verified by reading the actual `delayTime` of
  both lines: at 138 bpm, `kb-delay` 0.2174 (half a beat) and `gtr-delay`
  0.3261 (three quarters).
- **No value toasts.** Every stepper used to raise a line of text on change.
  The panel already shows the value an inch away from the button you pressed.
- **All five PLAITS knobs are one size.** Three were radius 46 and two were 36,
  which is how the real module is laid out and reads as a mistake on a flat
  panel — the row wasn't level, DECAY and LPG were visibly smaller, and the run
  didn't reach the right edge. One `KNOB_R` and one `knobX(i)`, so draw, hit
  and centres can't disagree. The engine block is smaller and higher (it's the
  least-touched thing on the panel and was the most crowded), and there's 92 px
  of air under the knob centres instead of 78, because `drawKnob` puts its
  label at `cy + r + 24` and at radius 42 those words were landing on the strip
  below.
- **`centres()` was still on the old engine button width** after the block
  shrank — 54 where draw and hit had gone to 46. That is precisely the drift
  the comments in that file warn about, so the geometry now lives in
  `layout()` (`engBtnW`/`engColX`) and is read three times instead of declared
  three times.
- **RINGS: the strip is two equal cells.** POLYPHONY took whatever the 300 px
  OCTAVE left it — 660 px for a three-value stepper, a cell the width of the
  panel with its value stranded in the middle. And a "four ring together"
  caption sat at `y+53` under a value drawn at `y+43`: two strings on top of
  each other. The caption said what the value already said and is gone.
- **The sheet never swapped panels.** `syncPanelSheet` asked "is a sheet open"
  and stopped there, so opening RINGS while the PLAITS sheet was up left the
  old drawing sitting on screen: the guitar's button appeared to do nothing,
  and every knob you then turned belonged to the keyboard. It tracks
  `sheetWhich` now. Found by screenshotting the swap rather than trusting it.
- `audioDebug()` reports every delay line's repeat time, which is what made the
  tempo claim testable instead of assertable.

## 2026-08-22 — she answers every time, and she has no card

Reported as: click her more than once and she says nothing, and the text panel
comes back. Both symptoms, one cause, and the cause was mine.

- **A click was a download.** Moving her to buffered playback made every line
  a fresh network request at the moment you clicked. Measured on a throttled
  phone connection: **nineteen of twenty clicks made no sound**, because each
  new click superseded the previous line while its mp3 was still arriving, so
  nothing ever finished coming down. Click her twice and she's mute for the
  rest of the visit. The card appearing was the same fault seen from the
  outside — a fetch that eventually died fell to miming, and miming raised the
  card.
- **`preloadAll()`** pulls every take down in the background once you're in
  the room, three at a time so it doesn't fight the rest of the room for the
  pipe. All 43 of them are ~2 MB, less than one of the models. After that a
  click is a decode from memory. Verified by **cutting the network off
  entirely after entry and clicking her twenty times: twenty lines, no
  silence** — plus the same run on a 180 kbps/400 ms connection.
- **The card is gone**, not disabled — `_buildPanel`/`_drawPanel` and
  `fx.silent` are deleted. It was built as a kindness and worked as an alarm:
  the only time you ever saw it was when her voice had failed, so it read as a
  glitch. She speaks; that's the whole interface.
- Her mouth no longer flaps before there's sound. `voicing` was set when a
  clip was *requested*, not when it started, so a loading take looked like a
  silent conversation. It's set on `start()` now.
- `~/metro-smoke/trinityclicks.js` clicks her twenty times through the room's
  own dispatch and fails on any click that makes no sound or raises a card;
  `SLOW=1` throttles, `SLOW=off` disconnects. `voicelock.mjs` gained the
  matching unit case: a preloaded take plays with the network gone.
- Also fixed in passing: the panel deletion took `_tag()` with it (her floating
  name), which broke the whole page. Caught by loading the room, not by the
  syntax check — `node --check` has nothing to say about a method that no
  longer exists.

## 2026-08-22 — Trinity stops arguing with herself

Reported as "she's glitching and doesn't have enough space to fly around the
user, like she's getting stuck". She wasn't stuck — she was going both ways at
once, once per frame.

- **The oscillation.** She yielded inside 1.15 m and walked back to her post
  the instant she was outside it. Stand anywhere near the post and walking
  back to it walks her into you again: yield, travel, yield, travel, every
  frame. Measured standing half a metre off her post — **143 state changes and
  142 direction reversals in three seconds, 4.67 m walked to end up 5 cm from
  where she started**. Now 1 state change, 0 reversals, and she settles.
- Two rules, both saying that ground given has to stay given. Personal space
  is a **band**: she yields inside `YIELD` (1.15) and keeps yielding until
  you're outside `CLEAR` (1.5), so the boundary can't be straddled. And she
  **does not walk home while you're standing on her post** — she waits where
  she is until you step off it, then goes back as before.
- **The frozen case.** Standing exactly on her, the away-vector was a division
  by nothing: no direction to flee in, zero movement, which is the half that
  actually looked like being stuck. Under 8 cm she uses her own facing
  instead — she's looking at you when you're that close, so behind her is as
  good an answer as exists.
- **"Not enough space to fly around."** Straight-back plus axis-slide only
  ever tries the two world axes, so crowded toward a wall she ground into it.
  `_retreat` now sweeps outward from directly-away — a bit to one side, then
  the other, out to nearly ninety degrees — and takes the first opening, which
  reads as her slipping around you along the wall.
- She also won't pick a roam target within `CLEAR` of you, and a blink home
  won't land her inside you. Same bug as walking home into you, just slower.
- `~/metro-smoke/guidecrowd.js` is the measure: it stands on her, crowds her
  toward a wall, and walks straight through her, reporting churn (metres
  walked over net displacement), state flips and direction reversals. Churn is
  1.0 in every case now — straight, purposeful movement — and the last check
  confirms she still returns to her post (0.33 m, idle) once left alone.

## 2026-08-19 — a headset visitor gets a body

Peers can see a VR visitor's arms and head move. Peers ONLY for now: you still
see a laser rather than your own hands, which is where the clipping problems
live and is a separate job.

- **The head TURNS, and it cost one group to do it.** The head, ears, hair,
  beard, face plane and voice halo were six siblings on `body`, each pinned at
  an absolute height (1.435, 1.47, and a hundred more inside `buildHair` /
  `buildBeard`). Re-parenting them under a pivot at `HEAD_Y` would have shifted
  every one up by 1.44 and meant rebasing the whole hair file. So `headPivot`
  carries a `headFrame` that undoes its own lift: a piece placed at 1.47 still
  lands at 1.47, and rotating the pivot turns the lot. **Not one coordinate
  moved.**
- **The arms REACH, with two-bone IK.** Aiming the whole limb at the hand was
  the first cut and it reads fine while your arm is straight — but the hand
  then sits at full stretch always, so a controller held near your chest drove
  a hand through the middle of your own torso. The forearm and hand now hang
  off an `elbow` group and both bones solve. Measured: the drawn hand lands
  9 mm from the sent hand with hands at the chest, 15–24 mm at full reach (the
  residual is the 2 cm quantisation plus the hand mesh's own offset).
- **The body follows the head lazily, and this is why `controls.yaw` had to
  stop being the whole story.** In a session `controls.yaw` is set from the
  head's direction every frame, so a peer's entire BODY swivelled every time
  they glanced sideways — an owl, not a person. `bodyYaw` in xr.js now gives
  about 55° of free look before the torso is dragged round just far enough to
  keep up, and squares up slowly when you hold still. The head carries only the
  difference. `controls.yaw` is untouched — movement and aiming still use it.
- **Quantisation is not about bytes, it's about the idle filter.** presence.js
  keeps a still room quiet by dropping poses that match the last one; a head is
  never perfectly still, so at full precision that filter would never fire
  again. xr.js rounds head angles to 0.02 rad and hands to 2 cm, and those
  rounded values are what the dedup key is built from.
- Hands travel in the ghost's OWN frame — xr.js undoes the `yaw + PI` the ghost
  will apply — so a raised right hand comes out on the right shoulder.
- Nothing is sent from a flat screen: `vrPose()` returns null off-session and a
  desktop pose is the same four numbers it always was. Undriven joints ease
  back to their rest pose, so a peer who takes the headset off relaxes instead
  of freezing mid-gesture. The glow-blob tier has no joints and is skipped.

New smoke: `~/.metro-smoke/vrbody.js` injects a fake peer over BroadcastChannel
with chosen head and hand values and measures where the joints actually ended
up — including the hand-lands-on-target error, and that the arms relax when the
VR fields stop arriving. It caught its own bug: adding the elbow changed the
arm's child order, so the test had been measuring the elbow, not the hand.

## 2026-08-19 — one volume, everywhere

- Same day as "Trinity, quieter in a headset", and a correction of it. That
  change turned her down in VR only, which made her level a per-platform
  argument — and "turn Trinity down" was never a per-platform request. She is
  a character with a speaking volume: if she's too loud she's too loud in the
  bedroom, on a phone and in a Quest.
- `VR_VOICE` is gone. `VOICE_LEVEL = 0.5` in main.js is the one number, read
  per line at `fx.say`, applied on every platform. Anyone changing how loud
  she is changes it in one place and is done.
- 0.5 is a judged number. The only way to set it is to stand in the room and
  listen to her.
- Checked headless through the real `guide.speak` → `fx.say` → say.js path on
  a desktop viewport and a phone viewport, each with `presenting()` false and
  true: 0.5 in all four, read off the gain node the graph is actually handed.

## 2026-08-19 — people stop looking like stickers

**The fix for the silhouette bug worked and looked awful.** Every avatar colour
was carrying an `emissive` floor of itself, which is what made a body in an
unlit corner readable — and also what made it look pasted on. The reason is
worth writing down: emissive is CONSTANT ACROSS THE SURFACE. Carry enough of it
to read in the dark and the chest, the shoulders and the underside of the chin
all sit at the same value. Nothing on the body has a gradient, so nothing on it
reads as light falling on an object. It wasn't too bright. It was FLAT.

Two terms replace it, and the point of both is that they VARY over the body:

- a **hemisphere fill**, a fake sky-above / floor-below bounce keyed on the
  world normal, so the tops of the shoulders and arms catch more of it than the
  undersides. That gradient is the whole job. It multiplies the surface colour,
  so it stays that person's colours.
- a **rim**, a fresnel edge that only appears where the body turns away from
  you. This one deliberately does NOT multiply the colour — a share of
  near-black is near-black, so the fill alone would leave a black tee invisible
  all over again. The rim traces the outline instead, which is all it takes to
  read a person against a dark room without lighting them up.

Both are injected into the Lambert shader rather than added as lights, so
there's still nothing to leak through a wall and nothing in the light budget.
All of it shares ONE compiled program — eight avatars in eight different colour
combinations added zero programs to the renderer, which is what the fixed cache
key is for.

Checked in the corner of the bedroom the window can't reach, the west end of
the arcade between the lamp pools, and under a lamp: shaded in all three,
flat in none.

## 2026-08-19 — Trinity, quieter in a headset

- She sat at the same gain everywhere, and a Quest is not a room: on speakers
  her voice crosses the bedroom with the rest of the mix around it, in a
  headset it's two drivers a few centimetres from your ears with nothing in
  between, and she stands close enough to talk to. Reported as "really loud
  when I was talking to her", which is exactly what that is.
- `VR_VOICE = 0.78` in main.js, applied at `fx.say` so it's read per line —
  the level follows you in and out of the headset rather than being decided
  once at boot. Desktop and phone are untouched at 1.0.
- A judged number, not a derived one. The only place it can be judged is with
  the thing on your head.
- `voicelock.mjs` gained a case asserting the volume reaches the gain node at
  all (it's the one part of this that can silently do nothing), and a headless
  run through the real guide confirms 1.0 on a screen, 0.78 with `presenting()`
  true, and 1.0 again after.

## 2026-08-19 — the VR windows get sized and placed properly

Follow-up to the same day's window work, from wearing it.

- **Canvas width is per-window now** (`DEFAULT_W` + `M_PER_PX`, metres follow
  pixels at a fixed density, so a narrower card is a physically smaller
  window rather than the same window with bigger text). The radio is four
  short buttons and two lines of text; at the full 640 it was mostly empty
  card to the right of the scan row. It's 440 px / 0.63 m now. The creator
  keeps all 640 — fourteen swatches in a row is what sets that width.
- **`beside:` places a window relative to a THING, not to your head.** The
  creator was sliding off your own view axis, which still left it between you
  and the podium — square in front of the figure it was previewing. It now
  anchors to the podium: left of the figure, at the figure's own bearing,
  however you walked up to it. Only the placement comes from the object; the
  height stays at yours, because the podium's anchor is at chest height and
  centring a 1.3 m card there hangs its bottom edge by the floor.
- **What clears the figure is the angle, not the distance**, so the card keeps
  its 30.8° offset and is reeled in to 1.85 m instead of parking out at the
  podium's 2.56 m. Half again as big to read, still well outside the figure's
  silhouette.
- Watch for this if you touch `vrui.js`: `W` is no longer a module constant.
  Hit-testing (`widgetAt`) and the `_widgets()` test hook both read `win.W`.
- **`minBottom:` keeps a card's lower edge off what it hangs over.** METRO OS
  opens where you stand at the desk, and a card centred on your eyeline hung
  its lower half across the monitor — it read as bleeding into the desk. The
  caller passes the real top of the thing (`Box3` over `world.dmTargets`, so
  it survives the layout editor moving the desk) and the card floats above it;
  never pushed down, only up. Card bottom went 1.14 m -> 1.39 m.
- **`open()` bakes the mesh's world matrix instead of waiting for a render.** A
  fresh mesh carries an identity `matrixWorld` until the renderer walks the
  scene, and the aim-tip interval raycasts on its own 150 ms clock — so a
  window opened just after a frame was briefly un-hittable and reported no
  hover. Found because the headless click test hit or missed the same button
  depending on frame timing (3 of 7 runs failed); it is 4/4 with the bake.

## 2026-08-19 — windows in VR, and the wall art stops chasing your head

Three of the room's overlays stopped being flat-screen-only, and two
offscreen passes stopped being rendered from the visitor's eyeballs.

- **`assets/js/vrui.js` (new): in-world windows.** A canvas painted onto a
  plane, hung where you're looking, worked with the laser and trigger like
  everything else in the room. Rows are declarative (`label` / `text` /
  `lines` / `buttons` / `swatches` / `gap`); text and labels may be functions,
  so `repaint()` re-reads the world instead of caching a snapshot. One window
  at a time. It closes on ✕, on walking 3.4 m from where you opened it
  (`tick`), on a room fade, and on session end.
- **The computer, the radio and the creator open in it.** `openPC`,
  `openPicker` and the radio click branch now fork on `inVR()` rather than
  bailing through `vrBlocked`. METRO OS mirrors its scrollback into a plain
  line buffer (DOM is invisible in a session) and offers its commands as
  buttons, since there's no keyboard in there. The creator is the same option
  lists driving the same live preview — the figure on the podium is world
  geometry, so a headset could always see it; only the panel was DOM. It hangs
  to your left so the figure stays in view, with turn buttons standing in for
  the mouse drag.
- **The radio got a real front panel while it was in hand.** It used to be
  one button cycling the entire dial — the only way to switch it off was to
  scan through every station to the end. Now: power, scan both ways, volume,
  close.
- **Windows win the raycast outright.** They draw with `depthTest: false` (a
  window buried in the desk is a window you can't read), so sorting the hit by
  distance let anything standing nearer — Trinity, a chair — steal clicks off
  a panel plainly on top of it. `castAt` casts the panel first and returns it
  if hit at all. The controller beams moved to `depthTest: false` /
  renderOrder 960 for the same reason: the cursor must read over the window.
- **The fix that was actually a bug in the room, not in VR:**
  `renderer.render()` **throws away the camera you pass it** and substitutes
  the headset's eyes whenever `xr.enabled && xr.isPresenting`. The acoustic-
  slab bake (`shaderbake.js`) and the KuKo rug (`world.js`) both render an
  ortho full-screen quad into their own target — so in a session both were
  being drawn **from the visitor's head pose**. That is exactly the reported
  symptom: the wall art slid around as you turned your head, and blacked out
  at the angles where the quad left the eye frustum. Both passes now clear
  `xr.enabled` for the duration, which is what the bathroom mirror pass
  (world.js ~5058) had been doing correctly all along — the two later passes
  just never copied it. Neither needs the mirror's viewport restore: both run
  before the frame's own `renderer.render`, which re-establishes it.
- Verified headlessly: `~/.metro-smoke/vruiclick.js` aims at each widget's
  real centre (via a `_widgets()` test hook) and fires the true click
  dispatch — the radio powers on and scans, `new` fills the terminal 6 -> 104
  lines, a hair chip rebuilds the podium figure. `~/.metro-smoke/xrbake.js`
  wraps `renderer.render` with `xr.enabled` forced true and asserts the guard:
  323 offscreen passes, none with the flag set; 150 room renders, all of them
  with it. All eight HTML entry points load clean.

## 2026-08-19 — the babylon bedroom is retired

`/wip/` is gone, and with it the 40 MB it was the only thing holding up.

- The bedroom rebuilt in Babylon.js was a complete, playable snapshot of a
  paused experiment. The three.js room has long since passed it, and it was
  costing 40 MB of GLBs, a 281 KB module and a live public page to keep a
  thing nobody was going back to.
- Removed: `wip/index.html`, `assets/js/babylon-bedroom.js`, and the 29 GLBs
  only it loaded. `assets/models/` goes **42 MB -> 2 MB** and holds exactly
  the seven the room actually loads. Also dropped the README paragraph and
  the now-pointless `Disallow: /wip/` in robots.txt.
- **The whole working page is on the `archive/babylon-wip` branch** (pushed),
  so it can be restored intact — that branch is a better record than
  `babylon-migration`, which has the module and 27 models but never had the
  page. Nothing is lost.
- Verified the way the last attempt should have been: **every HTML entry
  point loaded in a browser with the network watched.** All eight are clean.
  The single failure anywhere is a third-party Dropbox telemetry call on
  `/submit/`, which fails identically on the live site and predates this.
- Still not a speed win, and still worth saying: the main site never fetched
  any of it. This is a smaller repo, not a faster room.

## THE GARDEN — a listening path for the sound design

`music` at the desk computer stopped being a stub. It's a door now: it walks
you out to a gravel path with a raised soil bed either side, and every track in
the catalog grows out of one of those beds as a row of reeds whose heights ARE
that track's waveform. Click a plant to play it, click it again to stop.

Why a room and not a jukebox: a list of tracks is a scrollbar, and it gets
worse the more music you make. A path gets longer. The beds size themselves off
the catalog, so planting the fortieth track is a metre and a half more path and
no UI decision. And the venue keeps its own job — hosting a night, with
`set_dj` and the booth and the big screen — instead of being repurposed into a
worse browser. The catalog is plain data, so the decks can pull from it later.

- **`assets/js/garden/room.js`** — the beds. 256 peak buckets per track come
  down to 64 reeds, merged into ONE BufferGeometry per plant (every
  material-group is a draw call; 64 reeds have to arrive as one buffer). The
  row is also the playhead: reeds behind the position go warm, ahead stay dim,
  rewritten a slice at a time when the head crosses a reed — 64 writes a track,
  not per frame. So you can read how far into a piece someone is from the other
  end of the path. The whole room is 42 draw calls.
- **`assets/js/garden/player.js`** — streaming, NOT `decodeAudioData`. A
  ten-minute track decoded to an AudioBuffer is 230 MB of float32 and makes no
  sound until the whole file has downloaded; an `<audio>` element range-requests
  and starts in about a second. One element reused for the whole garden (a
  MediaElementAudioSource is welded to its element for life). Each track is
  panned at its own plant, so walking the path is the crossfade — which meant
  pointing the AudioListener at the camera every frame, since nothing else in
  this world has ever used positional audio.
- **`tools/garden/encode.mjs`** — masters in, web audio out: two-pass EBU R128
  to −16 LUFS (`linear=true`, a gain change not a compressor), AAC 128k with
  `+faststart`, 256 peak buckets, catalog entry. `--demo` plants eight
  placeholder pieces of deliberately different shapes so the room could be
  built and walked before a real track existed.
- The audio is **gitignored and lives on Cloudflare R2** (10 GB free, zero
  egress). Not in the repo: git keeps every version of every file forever, and
  audio is the thing you re-master — removing it later means rewriting history
  and force-pushing `main`, which this repo forbids. Not Supabase Storage
  either: 5 GB/month egress is about 600 plays of a 10 MB track, total.
  `tools/garden/README.md` has the bucket + CORS setup.
- The garden is **gated shut until `GARDEN_BASE` is set** (localhost always
  open). A deploy landing before the bucket is wired up would otherwise put
  visitors on a path of plants that all fail to play. The `whatsnew.js` line
  goes in with that switch-on, not with this commit — until then there is
  nothing for a visitor to notice.

Then ten real tracks went in (27 minutes, 29 MB) and the room needed more work:

- **The garden is SOLO.** Nobody is ever rendered out there, not even another
  real visitor walking the path at the same time — presence still flows, we
  just don't build a body for it. The headcount pill goes too: it answers a
  question this room isn't asking. Every other space here is somewhere you
  might run into somebody; this one is somewhere you go to listen.
- **A peak envelope of mastered material is a rectangle.** Ten loudness-matched
  tracks gave ten identical hedges — the plant was showing the limiter's work,
  not the music's. The shape is now `0.4 * peak + 0.6 * RMS`, **normalized per
  track** with a `^0.72` lift. Per-track is the right call precisely BECAUSE
  everything is loudness-matched: absolute height across plants encodes crest
  factor, not loudness, so spending the full height on each piece's own dynamics
  costs nothing and buys everything. Now `proteus` swells, `rachael alert` has
  its silent intro, `portal` and `tasty chips` fade out.
- **How long the row is, is how long the track is.** Every plant used to be
  2.05 m wide whether it was 0:32 or 6:42. Duration is real information and the
  bed is the only place a visitor can read it from twenty metres away. `sqrt`
  scaled, 1.15–3.0 m, with reed count following at 30/metre so planting density
  stays even. This is the thing that makes the garden read as varied.
- `tools/garden/titles.json` — the catalog is generated, so a name typed into it
  dies on the next encode. Names live here and are re-applied every run.
- `--reshape` recomputes every planted waveform from the encode already on disk,
  no re-encoding and no masters needed.
- Encoded at **128k AAC, not the lo-fi Metro offered to accept** — 27 minutes is
  26 MB against R2's 10 GB, so the constraint that made low quality sound
  necessary doesn't exist. Crushing sound design to save 6 MB would have been
  throwing away transients for nothing.

**The garden is OPEN.** The ten tracks are on Supabase Storage (bucket `garden`,
25 MB, public read / closed write) and `GARDEN_BASE` points at it, so `music`
walks you out to a path you can actually hear. Supabase rather than R2 because it
was already in the stack and needed no new account — R2 is still the intended
home and moving is one string.

- The upload window is a pair of migrations, opened and shut around the upload.
  Leaving an anon INSERT policy in place would let anyone with the site's public
  key write into the bucket; verified closed afterwards, and the procedure is
  written down in `tools/garden/README.md` for the next batch.
- **Proof that it works is the analyser, not a 200.** A cross-origin media
  element without CORS is *tainted*: it plays, it reports progress, and it feeds
  the Web Audio graph pure silence with no error anywhere. The smoke test asserts
  `level > 0` on a real deployed track — that's the only thing that can tell the
  difference.
- Supabase's free tier serves public objects `no-cache` whatever the object
  carries (the files are stored `max-age=31536000, immutable` and it's ignored —
  browser caching needs Smart CDN, a paid feature). So `stop()` now **pauses and
  rewinds instead of dropping the source**: stop-then-replay was re-downloading
  the whole track, and now costs zero extra requests. `leave()` is what actually
  releases the stream when you walk out. 5 GB/month is ~200 full-catalog listens;
  that ceiling is the reason R2 is still on the list.

`tools/garden/to-r2.mjs` is the migration off Supabase, ready to run the moment
the bucket exists: it speaks R2's S3 API and signs SigV4 out of `node:crypto`
(nothing to install), uploads with a real year-long immutable Cache-Control,
verifies **every** object over the public URL, and rewrites `GARDEN_BASE` with
`--commit`. It checks the headers that decide whether the room can *use* a file,
not just whether it's there — a missing `Access-Control-Allow-Origin` is the
failure that looks like success.

`--selftest` checks the signing chain against AWS's own published SigV4 example,
no credentials and no network. Worth having, because a bad signature is just a
403 with no hint which of four derivations was wrong — and because the first
version of that test was itself wrong (in AWS's example the query string belongs
in the canonical QUERY field with an empty payload; putting the query in the
payload yields a convincing mismatch and sends you hunting a bug that isn't
there).

Seven things the room taught us, all now in CLAUDE.md's three.js section:

- **The toon pass does not carry `vertexColors`.** It rebuilds every
  Lambert/Standard material from a fixed field list, and `vertexColors` isn't
  in it — so a base-to-tip gradient baked into a Lambert's colour attribute
  silently becomes a flat colour. The reeds are MeshBasic, which the pass skips.
- **A sky dome must write depth.** The bedroom and arcade are scope `home` and
  are never culled by anything, so they are always in the scene. A dome with
  `depthWrite: false` doesn't occlude, and the house rendered straight through
  the sky and sat on the garden's horizon 160 m away as a black silhouette.
- **`sizeAttenuation` on a Points cloud that can approach the camera.**
  World-sized points blow up: a firefly drifting past the camera filled a third
  of the screen with a cream square. Stars and motes want a fixed pixel size.
- **A new position-based room needs its cull test FIRST.** `bucketRoomGeometry`
  and `roomScopeOfPos` both classify by `z > 40 → gym`; the garden at z=160 was
  filed under the gym until its own `z > 120` test went in ahead of it.
- **Frequency-domain analyser bytes are a dB scale.** Taking their "RMS" for a
  level meter pegs at 1.0 on anything louder than a whisper, so the plant sat
  at full brightness and never breathed. `getByteTimeDomainData`, centred at
  128, is the actual amplitude.
- **A shape with no light on ANY face reads as a hole, not an object.** The lamp
  hoods sat above their own bulbs with the spot pointing down and away, so
  nothing in the room lit them — a black wedge cut out of the sky whenever you
  stood near a lamp. Emissive, again: the fixture lifts its own floor.
- **Don't spawn someone inside the furniture.** The arrival step was 1.2 m from
  the first lamp post, so you materialised with a hood filling the corner of
  the frame. The first lamp now starts 5.2 m in.
## 2026-08-19 — put the models back, /wip/ was using them

Correction to the entry below, same day. **That deletion was wrong and it
broke a live page.**

- `/wip/` — the paused Babylon bedroom, live, linked from README.md and
  robots-disallowed — loads 29 of those GLBs through
  `assets/js/babylon-bedroom.js`. It went to **21 GLBs 404ing**.
- The mistake was the search, not the reasoning. `grep` over `assets/js/` and
  root `*.html` finds nothing, because **`wip/index.html` is a subdirectory
  page** and was never in the glob. `babylon-bedroom.js` looked orphaned; it
  is loaded by `wip/index.html:273`.
- The lesson that generalises: **prove an asset is unused by watching the
  network on every PAGE the site serves, not by grepping the code.** There are
  nine HTML entry points here, not one. `find . -name "*.html"` is the list.
- All 36 GLBs restored. `/wip/` works again.

## 2026-08-19 — 40 MB of models nothing was loading

Housekeeping, asked for directly. Worth being clear about what it does and
does not do: **the site was never fetching these, so this is not a speed
win.** It is a tidier tree and a smaller clone.

- `assets/models/` held 36 GLBs, 42 MB. The live world loads exactly **seven**
  — the four scanned arcade cabinets and the three smoking-corner props
  (world.js:5421-5427, the only two `GLTFLoader` call sites in the codebase).
- The other 29 (40 MB) were referenced only by **`assets/js/babylon-bedroom.js`**,
  the paused Babylon.js migration of the bedroom. **Nothing imports that file
  and no HTML loads it** — Babylon itself isn't even on the page. It is why
  every one of these looked "used" to a grep.
- Verified by watching the network rather than by reading code: on a full
  load the browser requests those seven GLBs, all 200, and asks for nothing
  else. Deleting files the page never requests cannot change what it draws.
- Removed with `git rm`, so every one of them is still in history and can come
  back with `git checkout <commit> -- <path>` if a model is ever wanted again.
- `babylon-bedroom.js` itself is LEFT IN PLACE — it is a paused migration, not
  a 3D asset, and that call isn't this job's to make. Flagged instead: 281 KB,
  dead, and now pointing at 29 files that no longer exist.

## 2026-08-19 — the wall art stops repainting the screen

Same day, same complaint: still choppy on a desktop. The lights were the
biggest single cost but they were not the only one.

- **Measure the thing you are actually running.** At dpr 1 the spawn view
  costs 3.0 ms. At dpr 2 — which is what any Retina Mac runs — it cost
  **19.4 ms, about 51 fps.** That is 6.5x for 4x the pixels, which is the
  signature of fragment cost, and it is invisible unless you measure at the
  pixel ratio the user actually has.
- **The acoustic slabs were being evaluated per SCREEN PIXEL.** Fourteen
  hand-written Shadertoy pieces, worn as materials on the slabs, so each one
  ran over every pixel it covered, every frame, forever. **47% of a frame at
  spawn.** The worst spot in the room was the desk: **61 ms, 16 fps**, because
  from there the gallery wall fills the view.
- None of that bought any visible detail. A slab is half a metre wide.
- **So each piece now paints its own small texture and the slab wears that**
  (`shaderbake.js`) — the same trick the KuKo rug already used. Cost stops
  scaling with resolution or with how close you stand, and becomes fixed.
  512 px tall on desktop, 256 on touch; at 288 the big east panel was
  visibly soft up close, and 512 was the point where an A/B at 1:1 pixels
  stopped showing a difference.
- Three limits keep it honest: it steps at **20 Hz** (generative art at 20 fps
  looks exactly as alive as at 120), at most **2 panels redraw per frame**
  round-robin so fourteen can never spike one frame, and **a panel you can't
  see doesn't redraw at all**. Every panel is painted once at build time so
  none is ever blank.
- **Get the radius right or you make it worse.** The first cut used 9 m, then
  18 m — and at 18 m the ARCADE got *slower* (4.26 -> 5.67 ms), because it was
  faithfully repainting bedroom panels from 12 m away through a doorway. The
  bedroom is ~8.5 m corner to corner, so 9 m keeps every panel live from
  anywhere inside it and dead from anywhere outside.
- The render target is tagged `SRGBColorSpace` so the trip through a texture
  encodes and decodes back to the same pixels. Verified against the live
  shader at 1:1 — the colours match.
- **Result at dpr 2:** spawn **24.2 -> 8.2 ms**, desk **61.3 -> 8.0 ms**,
  gallery **23.1 -> 8.5**, doorway **13.5 -> 6.6**, arcade **5.0 -> 4.5**.
  Every position in the room now sits inside the 120 fps budget. 0 shader
  recompiles, no page errors, and 9 of 15 panels repainting at any moment —
  the other 6 being exactly the ones behind you.

## 2026-08-19 — one bank of lights, refilled every frame

Desktop was asked to run smoother. It measured as light-bound, not
geometry-bound, and by a margin nothing else came close to.

- **The room was never CPU-bound.** A CPU profile of the live loop came back
  71.6% idle, and every non-idle entry in the top twenty was inside three.js's
  own renderer — not one function from world.js or main.js. Frame intervals
  sat on vsync at a flat 16.7 ms. By every measurement available from
  JavaScript the room was fine, which is why this went unfound for so long:
  the CPU submits the frame and walks away while the GPU falls behind.
- **GPU timer queries (`EXT_disjoint_timer_query_webgl2`) told the real
  story.** At a Retina pixel ratio, on an M1 Max, one frame took **46 ms —
  about 22 fps**. With every point and spot light hidden it was 2.25 ms. The
  bedroom+arcade carry **44 lights**, every lit fragment loops over all of
  them, and that was **95% of all GPU time**.
- Beware `gl.finish()` as a fence here: an earlier pass timed with it reported
  dpr 2 (6.9 Mpx) as costing the same as dpr 1 (1.7 Mpx), and a *fewer*-lights
  case as slower. It is not a real sync on this ANGLE/Metal backend. Timer
  queries are, and shader recompiles will still creep inside the timed window
  unless every material is re-rendered to completion first.
- **The fix could not be "switch lights off when they leave the view",**
  because changing the light COUNT recompiles every shader in the scene.
  Turning your head would stutter.
- **So the count never changes.** `lightpool.js` holds one fixed bank of slots
  (12 point + 12 spot on desktop, 8 + 6 on touch). Every frame the lights that
  actually matter are copied INTO those slots — position, colour, distance,
  decay, cone — and a slot nobody wants fades to zero and waits. Originals
  stay in the scene graph but are never drawn, so whatever animates their
  intensity or drags them around still works untouched.
- **Half of it is exact, not approximate.** A light with a finite `distance`
  physically cannot touch a fragment outside its own sphere, so any light
  whose sphere misses the view frustum is contributing nothing and dropping it
  changes no pixel. Only when more lights survive that test than there are
  slots does the pool start choosing.
- **Scoring saturates if you let it.** The first version ranked lights by
  `intensity x reach / d^2` with `d` clamped at 0.25 — so any light you were
  STANDING INSIDE divided by ~0 and scored off the scale. The arcade's twelve
  wide ceiling lamps took every spot slot, the podium's own spot went out, and
  the figure standing on it went flat grey. Ranking on apparent size with a
  floor under the divisor (`max(reach * 0.35, d)`) makes being inside a lamp
  worth about 3x instead of 16x, and the feature lights keep their slots.
- Slots are sticky: a light that keeps its slot never moves, and one that
  loses it dims out over 0.18 s rather than vanishing.
- **Result, same tree, same view, one session:** dpr 2 **46.0 ms -> 8.8 ms**
  (~5x, 22 fps -> 60 fps+), dpr 1 **9.6 ms -> 2.8 ms**. Verified **0 shader
  recompiles** across a full spin-and-walk of the whole space (87 programs
  before, 87 after), p99 frame 21.8 ms, 1 frame over 25 ms in 1196.
- Every other room fits entirely inside the slots (crew 8, desi 3, gym 6,
  venue/studio 5), so the pool is provably a no-op outside home.
- Side effect worth having: home now presents at most 12 point + 12 spot to
  the shader — **72 vec4 of light uniforms on desktop, 40 on touch, against
  the 217 that used to be the worst case** and the 256-vec4 Adreno cap that
  caused the see-through-walls bug on cheap Androids. That headroom is now
  enormous.

## 2026-08-19 — she goes quiet, the room notices

Follow-up the same day: with the synth locked out, she played one line and
then went silent for the rest of the visit on a phone. Three separate faults,
and the first one is the one that was actually killing her.

- **An AudioContext can stop without telling anyone, and iOS has a state the
  others don't: `interrupted`** — a phone call, another app taking the audio
  session, the screen locking. Nothing in the room ever checked. `resume()`
  is only allowed from a user gesture, so a context that stopped stayed
  stopped for the whole visit, accepting everything played into it and making
  no sound, reporting success the entire time. `wakeAudio()` (ambience.js) is
  now hung off any pointerdown/touchend: whatever you touch next brings the
  room back. say.js's own `wake()` checks for anything that isn't `running`
  rather than only `suspended`, and re-checks after the decode, since the
  context can go away underneath an await.
- **WebAudio nodes nobody holds a reference to can be collected**, and a
  collected node mid-chain is silence with no error. The source/gain/analyser
  chain is now kept in a variable and torn down explicitly — which also fixes
  a leak the first pass introduced, where every line left its analyser wired
  into the master bus forever. The element path matters more here than the
  buffer path: `createMediaElementSource()` is a one-way door on iOS, so a
  collected node there is an element that plays to nobody, permanently.
- **A mimed line with no card is indistinguishable from a broken guide.**
  `fx.silent()` asked a per-DEVICE question ("did any clips load?"), so a
  phone that loaded her takes fine but failed to play ONE got no card — she
  stood there moving her mouth in silence. It's asked per LINE now
  (`wasMimed()`), and her words appear for exactly the lines that didn't
  sound. Silence is only an acceptable failure if you can still read her.
- `METRO_DEBUG.say.diag()` reports clip count, context state, what's playing
  and why the last line didn't, and a line that fails to play now says so in
  the console instead of vanishing.
- `tools/voice/voicelock.mjs` grew the two cases: an interrupted context is
  woken rather than ignored, and a mimed line asks for the card.

## 2026-08-19 — her voice or nothing

- **The browser synth can no longer speak for Trinity.** Every line she has
  is rendered in her own voice (Lily), but a recording that failed to play
  fell through to `speechSynthesis` — so on a phone you could meet two
  different Trinitys in one conversation. Now a line that arrives with a clip
  id never reaches the synth at all: if the take can't be played she MIMES it
  instead, right rhythm, right duration, subtitles intact. Silence is a
  smaller lie than a stranger's voice.
- **Why it fired on phones and not desktops.** Her clips played through an
  `<audio>` element, and iOS only lets an element START inside a user
  gesture. By the time we'd awaited the manifest or a fetch, the tap that
  triggered the line was long gone, `play()` rejected, and the old code read
  that as "the file let us down". Clips now decode to buffers and play
  through the room's own graph — a `BufferSource` has no gesture rule once
  the context is running, which the [enter] tap already guaranteed.
- Buffered playback pays a bonus: the analyser sits on a real source, so her
  mouth and glow ride the actual syllables on every path, not just some.
- Decoded buffers are LRU-capped at 8 (decoded PCM is heavy and there are 43
  clips); the fetched bytes are shared, so two taps on the same line are one
  request. Both INTRO takes are warmed once the manifest lands, so the hello
  doesn't wait on the network on a cold cache.
- One retry 300 ms after a failed fetch, then the element as a second try,
  then mime. The retry is there because the real failure is a phone's network
  blinking, not a missing file.
- A line edited without re-rendering now warns in the console and mimes,
  rather than quietly getting said in the wrong voice.
- Her subtitle card now shows whenever the takes didn't load, instead of
  asking whether the device owns a synth — that question stopped mattering.
- Tests: `node tools/voice/voicelock.mjs` (no deps, stubbed browser) covers
  the four paths and is in the repo, and
  `/tmp/metro-smoke/trinityvoice.js` taps her in a phone-shaped headless
  Chrome with clip fetches broken and asserts `speechSynthesis.speak` is
  never called.

## 2026-08-24 — the phone panel gets a keyboard, and every setting gets a minus

Three things, all from one screenshot of the sheet on a phone.

**The panel was on screen twice.** The sheet was locked to the bottom AND the
3D one was still hanging over the desk behind it. It had been left up on the
theory that other people in the room should see what you're working on —
which was simply wrong. Panel visibility is never broadcast; nobody has ever
seen anyone else's. `setOpen(on, inWorld)` now draws the 3D copy only when
there's no sheet.

That needed **open and visible to stop being the same thing**. `isOpen()` was
`() => group.visible`, so "open but not drawn" reported itself CLOSED and the
sheet never appeared at all. It's its own flag now, and the places that mean
"is the 3D one on screen" (the raycast list, the per-frame repaint) ask
`inWorld()`.

**The panel covers the keyboard it belongs to** — a set of parameters for
something you can no longer reach. So the sheet carries its own keybed: ten
keys, 38 × 96 CSS px on a phone, at the bottom where a thumb already is,
feeding exactly the same `synthPress()` the wooden one in the room feeds, so
scale, root, transpose and the arp all behave identically. Ten and not the
room's fifteen because fifteen would be 26 px each, narrower than a
fingertip, and the OCTAVE stepper reaches everything the other five would
have. Sliding along them plays them. RINGS gets one too, walking the
pentatonic neck.

**Every setting is a stepper now** — minus at the left of the cell, plus at
the right — except ARP and HOLD, which stay taps because a minus and a plus
on an on/off is two buttons doing one job. Tap-to-cycle meant going back one
scale was five taps forward, and nothing on the face said a tap did anything.
Two of them were forward-only in the code as well (`octaves` and, once TEMPO
stopped being a knob, `bpm`), which is exactly the bug the steppers exist to
prevent: a minus that silently goes up.

Two smaller things the work turned up:

- **The cells needed bodies.** A minus at one cell's left edge sits right
  beside the previous cell's plus, so two neighbours read as one run of four
  buttons. Each cell is drawn as a unit now.
- **`setPointerCapture` can throw**, and because it ran first, the exception
  took the whole handler down with it — the key never sounded and the knob
  never latched. It's wrapped: a capture is an optimisation, the note is the
  point.

## 2026-08-24 — one size for both module buttons

The button on the keyboard that opens PLAITS and the button on the guitar
that opens RINGS are the same control doing the same job on two instruments.
They were written separately and had drifted — 0.055×0.012×0.03 against
0.042×0.014×0.026 — which is obvious the moment you look at both in one
session. `MOD_BTN` in world.js is the one size now, and both read it, so
neither can wander off again. Colour is the only deliberate difference: blue
for the synth, green for the resonator.

**That was not the whole difference, though, and the rest isn't code.** The
saved layout scales `synthbtn` to **1.71×** — somebody sized it up with `+` in
the editor — while `ringsbtn` sits at 1.0. So the two still render at
different sizes, and changing the source can't fix it: `applyLayout` restores
the stored scale over whatever world.js says, exactly as it does for position.
Same trap as the panel placement earlier today. Evening them up is a layout
edit: `R` on the synth button drops it back to the shared size, or eleven
presses of `+` on the guitar's takes it to 1.71 (1.05¹¹ = 1.710).

## 2026-08-24 — the panels come to the thumb

PLAITS and RINGS hang in the room on a canvas, which is right for a mouse and
right for a laser. On a phone it is the wrong shape entirely: a knob is about
seventeen CSS pixels across at arm's length, it moves when you turn your head,
and setting one means landing a tap on an exact point of a ring.

**So on touch the same panel is also drawn onto a sheet locked to the bottom
of the screen.** Not a second UI — the same `draw()`, the same `hit()`, the
same layout in the same canvas pixels, on a second surface. A separate mobile
implementation would be two things to keep in step, and they would stop being
in step the first week.

**The one thing that differs is how a knob moves.** In the room a tap sets it
by where you land on the sweep, because a crosshair has no drag. On the sheet
a knob LATCHES and then follows your finger anywhere on it — a real drag, the
way the desktop one already worked, which is the thing that was actually
being asked for. Once latched the whole sheet is the drag surface, so a thumb
sliding off the knob doesn't drop the value. 180 CSS px is the full 270°
sweep: about a thumb's reach without re-gripping. The in-world drag uses 320
because a mouse has a whole desk.

It sits at the bottom and is only as tall as its own aspect ratio needs, so
the instrument is still on screen above it. A panel that covers the room is a
panel you can't play under — which is the entire reason these are canvases in
the world rather than modals.

Pointer events rather than touch events, so a stylus and a tablet get the same
path, and `touch-action: none` on the canvas because double-tap zoom will
otherwise eat a knob turn. The in-world panel stays up alongside the sheet:
other people in the room should still see what you're working on.

## 2026-08-24 — the synth gets octaves too

The same stepper the guitar got, on the keyboard: −3 to +2, on a third row of
the PLAITS panel with the held-note chips beside it.

**It lives in `panel-kit.js`.** Two panels with the same control drawn twice
is how they end up different sizes, which is the whole reason that file
exists — `drawOctave`, `hitOctave`, `stepOctave` and `octaveCentres` are one
copy now and Rings was moved onto them in the same pass.

**`semiFor(key)` is the one place** that decides what note a key is: scale and
root map it, then the transpose shifts it. Both the keyboard and the arp read
it, because a second copy is how the two end up a register apart. Verified:
octave −1 with two keys held and the arp stacking two octaves gives
`[-12, -5, 0, 7]` — the base notes transposed, the arp's second octave still
stacking upward from them.

**The pitch floor went negative.** `pianoNote`'s chromatic clamp was 0..60,
so "three octaves down" silently became "no change" — the frequency is
`261.63 * 2^(semi/12)`, which is perfectly happy below middle C. −36..60 now.

The arp's own octave count is labelled **ARP OCT**, because "OCT" sitting two
buttons from a transpose called "OCTAVE" is two different numbers wearing the
same word.

## 2026-08-24 — the layout editor can tilt things, and Rings gets octaves

**Rotation on all three axes.** Yaw was the only one the editor had, which is
fine for furniture standing on a floor and useless for a panel that has to
face a person — the Rings one hangs over a leaning guitar and inherits the
lean. Q/E yaw as before, **Z/N pitch, J/K roll**. X, T and G were already
taken (the FX toggle, chat, the club) and the layout branch runs after those
in the same listener, so the free keys are the ones that got used.

`layoutSnapshot` stores `rx`/`rz` now, and `movableHomes` keeps them so R
resets all three. **`applyLayout` reads them only if the stored layout has
them**: every layout saved before today carries yaw alone, and a prop's
built-in tilt has to survive those — the telecaster leans −0.16 on X because
it's on a stand, not because anyone set it in an editor.

**The model steppers came back down** — 104 was an overshoot after 54 was too
small; 86 is comfortable without being the loudest thing on the panel.

**An octave stepper**, −3 to +2, beside the polyphony cell. The panel has no
FREQUENCY knob because the pitch comes from the fretboard, but a fretboard
fixed in one octave is a resonator you only ever hear one register of, and
MODAL or STRING two octaves down is a different instrument.

It's applied in `ambience.js` rather than in the wasm: it's arithmetic on a
note number and the module has no opinion about it. `ri_set` takes four patch
values, a model and a polyphony, and adding a seventh argument to a DSP
wrapper to add twelve to an integer would be the wrong place for it. It's kept
out of `ringsParams` for the same reason — everything in there is posted to
the audio thread, and this never needs to go.

## 2026-08-24 — the Rings panel moves over the headstock

Bigger model steppers (54x84 → 104x116, with the glyph at 52px and MODEL
written under each) and the panel now sits above the guitar's headstock: the
head is at local y 0.730 and its shape runs 0.124 further up, so 1.08 clears
it. It inherits the tele's own lean, which is what "above the headstock"
physically means.

`btnW` moved into `layout()`. It was declared three times — in `draw`, in
`hit` and in `centres` — which is exactly how a button gets drawn somewhere
its hit test isn't, and the whole reason that file has a layout function.

### The bit that wasn't the code

Moving the default did nothing, and the reason is worth keeping: **a saved
layout freezes every movable.** `layoutSnapshot` walks the whole registry, so
when the layout was saved this afternoon it pinned `ringspanel` at the
position it had at that moment — and `applyLayout` then restores that over
whatever world.js says, silently, on every load. Measured at runtime the panel
was at its old `(-0.62, 0.62, 0.22)` while the source said `(0, 1.08, 0.05)`.

`movableHomes` is captured at buildWorld, before any layout is applied, so it
holds the code defaults: **R in the layout editor resets the selected prop to
them**, and L saves. Written into CLAUDE.md, along with the fact that the
snapshot stores `p`/`ry`/`s` only — rotation on X and Z survives a layout but
can't be edited by one.

## 2026-08-24 — the guitar gets Rings

The telecaster's voice is now Émilie Gillet's **Rings**, running as wasm on
the audio thread beside Plaits and Clouds, with a panel on a button on the
guitar's body.

**It isn't a substitution.** Rings is a resonator: you hit it and it rings. A
plucked string is its native case, not a clever use of it — which is why this
is the right module for the guitar and not just the next one along.

### The wasm actually got rebuilt

`assets/wasm/mi.wasm` had only Plaits and Clouds in it. `tools/mi/README.md`
had the recipe and it worked: clone eurorack + stmlib + emsdk, add the module,
build, test. 272 KB → 316 KB.

Two things cost a build each:

- **`build_mi.sh` word-splits `$SRC` on purpose** — that's how a newline-
  separated list becomes an argument list — and this repo lives under "Metro
  Website". One space and the compiler is looking for a file called
  `Projects/Metro`. The wrapper is copied into the source tree and referenced
  relatively now; the only absolute path left is the quoted output.
- **Rings is in its OWN translation unit.** `rings/resources.h` and
  `plaits/resources.h` both define `LUT_FM_FREQUENCY_QUANTIZER_SIZE`, and
  they disagree: 129 against 130. One file compiles with nothing worse than a
  warning and whichever header lands second silently wins for every inline
  function in it. Nothing we call happens to index that table, which is the
  worst kind of safe — one upstream change from an off-by-one into a lookup
  table, in wasm, on the audio thread. Two files and the question never
  arises.

Driven the way `rings_test.cc` drives it, which is the only honest
documentation for using `Part` outside the firmware: note is MIDI minus 12
with tonic at 0, `strum` true for exactly one block, blocks capped at
`kMaxBlockSize` (24) so a 128-sample quantum is chopped into six. The
Strummer is deliberately unused — it exists to find onsets in an audio input,
and we know exactly when a string was plucked because something in the room
plucked it. `internal_exciter` is true: nothing is patched into the module's
input, so Rings supplies its own pluck, as the hardware does with an empty IN
jack. All six models verified sounding, with attack and tail, before any of it
reached the room.

### In the room

A fifth entry in `GUITAR_VOICES` whose oscillator fields are the TELE's, so a
guitar set to RINGS before the wasm lands — or if it never lands — is never a
silent guitar. Exactly the trick the PLAITS voice uses.

The panel is `rings-panel.js`: six models, the four hardware knobs, and
polyphony. FREQUENCY is missing for the same reason it's missing from the
Plaits panel — the pitch comes from the fretboard.

**Both panels now draw from `panel-kit.js`.** Two copies of a knob is how two
panels stop looking alike: somebody tunes the sweep on one and the other
quietly disagrees, and the room has two visual languages for one idea. The
knob drag is shared for the same reason.

### And placement is Metro's

`world.movables` gains four: both buttons and both panels. Where a control
sits is the thing you only know once you're standing next to it, and "I don't
like where that button is" was the whole reason.

`layoutClick` had to change for it. Movables NEST now — the synth button is
inside the MIDI keyboard and both are movable — and it scanned the registry in
declaration order, taking the first ancestor it found, which is the wrong one.
It walks up from what the ray hit and takes the first movable it meets: the
innermost. Nearest wins.

### Corrected while writing it

The panel's own hint line said the strings fed the resonator. They don't —
`internal_exciter` is true and Rings plucks itself. It says "every fret plucks
the resonator" now. And the strip carried a MODEL button directly under a
model stepper showing the same word, which is a second way to do a thing you
can already see.

## 2026-08-22 — the tour, shot to Metro's script

Ten beats, 58 seconds, Metro's own words with three fixes: "send me a DM"
became "send Metro a DM" (the `msg` command is labelled *send metro a message*
and lands in his inbox, not Trinity's — as written she was asking people to
message her about a thing she'd have to answer), the cat line was split so the
vacuum gag got its own shot, and the LAX line came out of the passive.

### What the recorder learned to do

`month` opens the wall on a given month, `monthSweep` walks it through several
inside one shot, `timeSweep` rolls the clock across a beat, `vacuum` switches
the cleaner on, `peer` puts another visitor in the room, `pc` opens the
in-world METRO OS window, `track` pans to follow something that moves, and
`atTo`/`atHold` let the aim travel from one subject to another partway through
a line. Beats set their own `fov` and `light`.

### Six things that each cost a render

- **The blinds were never broken.** `blindsOpen()` goes true, the stack
  gathers to 18% and parks at the left edge. Pressed against the glass at
  0.8 m, that stack and the pale near-towers fill a 78° frame and read as
  slats. It was the camera; the shot stands back at the desk now.
- **Block the cat like an actor.** Orbiting her wherever she'd wandered put
  the camera inside a wall twice. She gets a mark, and the camera holds still
  and pans. She has to be within 2.3 m too — that's the range at which the
  vacuum frightens her, and a gag that doesn't fire is just a pause.
- **A peer with no outfit is a glow blob.** ghosts.js falls back to one, and
  at a metre and a half that's a featureless pale egg rather than a person.
  Borrowing the local figure's spec builds a real avatar with a real name
  label — the same path a live visitor takes.
- **An aim that starts panning immediately shows nobody the first subject.**
  The guest was out of frame before the sentence naming her had finished.
  `atHold` waits.
- **Trinity stands where the camera is going.** At 1.1 m off the lens she was
  a brown blur filling a third of the synth shot. She gets blocked too.
- **Toasts are in the frame.** The room narrates itself in the corner — "the
  food bowl is still pretty full", "vacuuming, walk to clean the carpet" —
  which is right when you're playing and is a caption fighting the voiceover
  when you're watching. One landed in the middle of the vacuum gag. Hidden
  for the render, along with the whole HUD.

## 2026-08-22 — the cat is called Shartacus

She has been in this room since the beginning and nothing in it ever said her
name. The pill was three meters, Trinity called her "the cat", and the
terminal reported her mood without introducing her.

It came up writing the tour script: the video named her, and a video that
names an animal the room never introduces sends people in to meet a stranger.
A named animal is a character and an unnamed one is a mechanic, and the
difference costs one word.

The name goes in FRONT of the meters rather than in a tooltip, because a name
nobody sees isn't a name. Two of Trinity's lines re-rendered; the orphaned
takes were pruned.

## 2026-08-22 — a tour you can put on a feed

`node tools/tour/record.mjs` renders a 69-second portrait mp4 of the
bedroom with Trinity leading the camera and narrating in her own voice.
1080×1920, H.264, straight onto a feed.

**Frame by frame, not a screen recording.** Chrome will screencast the page,
but it delivers ~25 fps whatever the room is rendering at, and the interval
wobbles. Stepping the camera and taking a still each time decouples render
time from playback time: motion is exactly as smooth as the frame rate you
asked for, and the audio lines up by construction because frame N is always
at N/FPS seconds. ~200 ms a frame, so a minute of video is six minutes of
rendering — nothing, for something you make once.

**The voice is never captured from the browser.** It doesn't need to be. Her
lines render to mp3 up front and the audio track is assembled from the files,
so the narration is clean speech with no room tone and no fight with a
headless audio device. The room is still told how long each line is, so her
mouth and her glow run for exactly as long as the sentence.

### New in the room

`world.setWorldTime(date)` pins the room to a moment; null hands it back to
real time. `updateSky` reads it, so the sky, the window light, the beam, the
star projector and the city outside all agree and all STAY. `skyPreview`
already existed and says itself why it isn't enough: it repaints the view,
leaves the interior light alone, and `updateSky` takes it back within a
minute. Fine for a screenshot, useless for a six-minute render that would
otherwise watch the sun come up six times.

### Shared, because three copies is a decision

`tools/voice/eleven.mjs` now holds the key lookup, the POST and the mp3
shrink. `render.mjs` and `render-dj.mjs` each carried their own copy and the
tour would have been a third — and the KEY lookup is the thing you least
want three subtly different versions of. What deliberately did NOT move is
the voice id and the voice settings: those belong to whoever is speaking,
and a shared default is how a later session renders half of somebody's lines
as somebody else.

### Four things that each cost a render

- **Set the room dressing every beat, not once.** Blinds, dimmer and lava
  lamp are shared room flags that arrive from the database a moment after
  you enter. The first cut opened the blinds and had them shut again two
  seconds later, which put slats across the one shot the whole video is for.
- **The room lamp runs to intensity 26.** 0.72 of it washed the back wall
  and ceiling to cream and put out the star projector — the subject of one
  of the beats. 0.26 is a lamp on in a dark room.
- **The portrait FOV is ~100°**, solved so a player on a phone can see a
  whole wall. Right for playing, far too wide for a detail shot. Beats set
  their own now.
- **Her subtitle card appears in headless Chrome.** It's a fallback for a
  device with no voice at all, and headless has no speech synth — so she
  decided you couldn't hear her and printed the line, sliced in half by the
  portrait edge. Suppressed for the recording only.

The readouts stay in frame — a real LAX callsign is the cheapest proof the
room is live, which is the hardest thing for a video to convey. They're
nudged down out of the top strip where TikTok and Reels put their own
chrome, by a stylesheet that exists only for the render.

## 2026-08-22 — a month that's over is sealed

The wall turns over monthly; this is what makes the months behind it an
archive rather than a backlog. Once the calendar moves on, a note stays
exactly where its author left it — including from its author.

**The lock is in the database.** `move_note` refuses to move a bedroom note
whose `created_at` falls in a different LA month, and separately refuses to
move any note between the bedroom and the boat, which was otherwise the way
round it (move it to a boat wall, move it back). Verified against live data:

| attempt | |
| --- | --- |
| move a June bedroom note | **refused** |
| move an August bedroom note | allowed |
| move an August note onto a boat wall | **refused** |
| move a June *boat* note | allowed — the boat is exempt |

It belongs there and not in the browser, and today is the reason why: the
wall's only capacity guard ran client-side, so when it started refusing
things it left no trace anywhere and nobody knew for four days. A rule that
matters is a rule the server enforces.

INSERT needs no lock at all — `created_at` defaults to `now()`, so a new row
is in the current month by construction. There is no way to write into the
past.

**The browser explains rather than enforces.** `noteLocked(note)` gates three
places: the reader hides its re-hang button on a sealed note, picking one up
says *"june 2026 is done — that one stays where you put it"* instead of
quietly doing nothing, and the aim tip on your own sealed note says so before
you try. The post button re-checks the month at the moment of writing too —
the click path already refuses to open a composer on an older month, but a
composer opened at 23:59 on the 31st is posted in a different month than it
was opened in.

One more path: a peer broadcasting `notemove` for a sealed note is ignored.
The database would refuse the write, so honouring the live event would show a
move that un-tells itself on the next reload.

THE DESI is exempt throughout, the same way it's exempt from the month view.

## 2026-08-22 — the wall gets a calendar

Making the notes smaller bought two months and would have bought the same
problem back in November. A wall is a fixed amount of room; the room keeps
going. So the wall stops being a surface and becomes a place with a history.

**It shows one month at a time.** New notes land on the month we're in, which
starts empty every time the calendar turns over, and the months behind it are
still there to walk back through. "Full" stops being a state the wall can
reach, and nothing is ever deleted — which matters, because the room's own
promise is *"it's on the wall. it stays."*

**The plate** (`wall-months.js`) hangs across the top of each bedroom wall and
says which month you're reading, how much is on it, and whether it's the one
you can write on. Arrows either side, and a rail of ticks underneath — one per
month since the room opened, INCLUDING the quiet ones, tick height square-
rooted from that month's traffic. The rail is a timeline, so the gaps are part
of what it tells you: you can see at a glance which stretches of this room's
life had people in them. Tap a tick to go there.

One canvas, one material, three meshes — the month belongs to the room, not to
the wall you happen to be facing, and sharing the texture makes three plates
saying the same thing true by construction instead of by remembering to redraw
all of them. It hangs above the notes rather than among them: `BAND_HI` 0.92 →
0.85 stops notes at 2.295 m and the plate's lower edge is at 2.346.

### The parts that would have bitten

- **`all` is the archive; `byId` is only what's hung.** So `remove()` un-hangs
  and `forget()` deletes, and they are not the same call. Getting them the same
  way round means walking back a month empties it permanently.
- **Switching months throws the meshes away rather than hiding them.** Every
  note owns a canvas and a texture; a room that has been going for years would
  otherwise carry every one of them in memory to show you twenty.
- **Months are LA months.** `created_at` is UTC, and a note posted at 02:00 UTC
  on the 1st went up the evening *before* in Los Angeles. It belongs to the
  month the person was living in when they wrote it.
- **You can read any month; you can only write on this one.** Clicking a wall
  while reading June brings the wall forward instead of refusing — one click to
  come back, and the aim tip says so. Posting into a month that has been and
  gone would make the archive a lie.
- **THE DESI is exempt.** Its three walls hold fourteen notes between them, most
  of them hers. Hiding those behind a month you have to go looking for is the
  wrong trade; the boat shows everything, always.
- **`months()` is memoized** — the aim tip and the plate's hit test both ask,
  several times a second, and the honest answer walks the whole archive.
- The wall opens on the newest month that actually has something in it, not
  blindly on this one. Otherwise the first visitor on the 2nd walks in to a bare
  wall, and the entire reason this exists is that the wall made a bad first
  impression.

The note-shrink and the "this wall is full" guard from earlier today both stay.
They shouldn't fire again, but a single viral month is exactly the case where
you want the belt as well as the braces.

## 2026-08-22 — the wall was full, and nothing said so

Somebody tried to leave a note and it didn't appear. It wasn't a bug in the
posting path — **all three bedroom walls were physically out of room**.

The blackout dates from **2026-08-18 01:15**, the last note that landed
(*Aa*'s "Hi", back wall). Everything after that was refused. An earlier draft
of this entry said "since early August", which the successful posts on the
13th, 16th and 18th plainly contradict — the walls filled one at a time and
the last of them closed with that note.

### How it hid

The packed check runs in the BROWSER. `canPlace` resolves a spot before
`store.add` is ever called, precisely so a full wall can't fire the Discord
webhook and leave an orphan row — good reason, bad consequence: a refused note
produces **no server-side trace at all**. Five days of Supabase edge logs held
exactly one POST to `/rest/v1/notes`, and it succeeded. There was no error to
find because nothing ever asked.

Running the site's own `canPlace()` against the live database over an
800-point grid: **back 0% free, west 0%, east 0%.** That is the whole bug.
`_resolveSpot` sweeps every legal patch before it gives up, so a single `null`
is already a complete answer.

### Why it filled

The wall is much smaller than it looks. Thirteen acoustic slabs each push a
no-post rect, and between them they leave only **15–23% of each wall postable
before a single note goes up**. Fifty-nine notes then took the rest.

### The fix: smaller notes, more of the wall

Measured against the live wall, re-placing every existing note at each
candidate size and then packing until nothing more fits:

| | back | west | east | total |
| --- | --- | --- | --- | --- |
| as shipped | 0 | 0 | 0 | **0** |
| taller band only | +7 | +1 | +3 | +11 |
| 0.26 + pad 0.02 + band 0.92 | +24 | +16 | +18 | **+58** |
| 0.24 | +32 | +21 | +23 | +76 |

`NOTE_W` 0.30 → **0.26**, `PHOTO_W` 0.38 → 0.33, `LINK_W` 0.36 → 0.32, `PAD`
0.03 → 0.02, `BAND_HI` 0.86 → 0.92. Thirteen percent off each side, which is
barely visible and roughly doubles the wall's life. A note needs its WHOLE
footprint clear, so shrinking wins area back faster than linearly — that's why
13% off turns "no room at all" into room for sixty. **Every one of the 73
existing notes still lands**, and none of the art moved.

### And the dead end is closed

The aim tip said "click to leave something" on a wall that could not take one.
The composer opened. You typed. Only then did it say no — and since the check
never reaches the database, what you wrote was gone with no record anywhere.
Four days of that was enough to catch a first-time visitor.

`notesWall.isFull(wallId)` now answers "is it worth opening the composer at
all", which is a different question from `canPlace`'s "can this go here". The
aim tip reads **"this wall is full"**, and the click refuses with a reason
instead of taking your note first. It's cached per wall — the honest answer
runs the whole fallback sweep against every note already up, and the tip asks
six times a second — and every path that changes what's on a wall drops the
cache.

### Worth keeping

- **A full wall leaves no server-side trace.** If notes stop appearing, measure
  `canPlace` against live data; don't go looking for errors that were never
  generated.
- To drive the LIVE data headlessly, just don't stub `METRO_CONFIG` — `config.js`
  ships the anon key, so a local page talks to the real database.
- The smoke scripts moved from `/tmp/metro-smoke/` to `~/metro-smoke/`. `/tmp`
  was swept out from under a session twice in one day, taking the scripts and
  their node_modules with it.

## 2026-08-18 — the keyboard grows a synth

The MIDI controller under the desk was a switch with five sounds behind it.
It now has **Plaits** in it — Émilie Gillet's twenty-four-engine macro
oscillator, the same wasm the studio runs — with a panel over the keybed
carrying every parameter that shapes it, plus an arpeggiator.

**The panel is in the world, not in the DOM,** and that is the whole design
rather than a preference. A DOM overlay takes the pointer, which means the
instant the parameters are up the keyboard underneath them stops being
playable — and playing while you turn a knob is the thing that was asked
for. It is also invisible in a headset. A canvas on a plane is worked with
the same crosshair and the same laser as everything else here, so the keys
answer the whole time it's open (there's a smoke test that stands at the
desk with the panel up and checks the crosshair still finds the keybed).

**It hangs off `midiKeys`, not off the room.** That group is a movable — the
layout editor can pick the whole instrument up — so a panel pinned to world
coordinates would have been left behind the first time somebody did.

### The audio: a second context, not a second engine

The studio has its own `AudioContext`; the bedroom has `ambience.js`'s. A
node belongs to the context that made it and the two graphs never meet, so
the room cannot borrow the studio's Plaits. What it CAN share is the hard
part: **an AudioWorklet registry is per-context**, so `ambience.initPlaits()`
adds the same `studio/mi-worklet.js` and the same `mi.wasm` to the room's
context and gets its own node out of it. One copy of the DSP, two rooms.

It's lazy — 266 KB most visits never ask for, fetched on the first reach for
the sound. And it's a sixth entry in `PIANO_VOICES` rather than a special
case, which buys the fallback for free: `parts` on that entry is the SYNTH
oscillators, so a keyboard set to PLAITS before the wasm lands (or if it
never lands) is never a silent keyboard. Same three-states-and-no-fourth
shape the studio's `miStatus` has.

`pianoNote`'s chromatic clamp went from 0..24 to 0..60. The songs never leave
two octaves, but a scale-mapped keybed with the arp stacking octaves on top
does — pentatonic reaches the third octave on its own.

### The arpeggiator, and why HOLD is the whole mechanism

The keybed has no key-UP. You tap a key; you don't hold one. So an arp that
waits for held keys would never start, and HOLD is not a convenience here —
it's the switch between the two ways this can work:

- **HOLD off** — a tap REPLACES the chord. One key, one running line.
- **HOLD on** — a tap ADDS to the chord, and tapping the same key again
  takes it back out. That is what lets you build something and then go and
  turn knobs while it plays.

Turning HOLD off clears what's held, so there's always an obvious way back
to nothing. UP / DOWN / UP-DN / RANDOM / AS PLAYED, one to three octaves,
five divisions down to 1/16 triplets, and its own tempo. UP-DN does not play
the turn-round notes twice; that's the limp in a naive up-down and you hear
it as a hesitation at each end.

**Scales do double duty.** Picking one re-maps the KEYBED as well as the arp,
so the fifteen keys play that scale instead of always C major. One setting,
one meaning — picking "minor" and finding the keyboard still in major would
be the surprising thing. Which is also why `presence.sendNote` now carries an
optional **semitone**: the key index alone stopped being enough to know what
was played, since a listener's own panel would have mapped it somewhere else.

**The arp survives closing the panel** but not leaving the bedroom. A
sequence you set running is a thing you set running, and the button that
closed the window is right there; walking out is a different intent, and it
stops like every other sound in this room.

### Small things that cost something

- **Knobs are drag-only on a mouse** — the studio's rule, for the studio's
  reason: a tap that jumped a value would go off every time you looked at
  the panel and clicked to look somewhere else. A touch screen has no drag
  to offer and neither does a headset trigger, so on both of those the tap
  IS the gesture and lands where you put it on the sweep.
- **The playhead redraw is rate-limited to ~12 Hz.** It's the only reason a
  running arp repaints, and a repaint is a 1024×548 canvas plus a texture
  upload; at 1/16 triplets and 200 bpm that's twenty a second to move a
  five-pixel bar. A closed panel repaints not at all.
- **The panel is only a raycast target while it's open.** three.js does not
  skip invisible meshes when it casts, so a closed panel left in the target
  list would have gone on silently eating clicks aimed at the monitor and
  the keys behind it.
- `synth-panel.js` exports `centres()` — the pixel centre of every control,
  computed from the same `layout()` the painter uses. A test that has to
  guess where a button is isn't testing the button, it's testing the guess,
  and the first version of that test failed on all eight of them.
- The canvas is 548 px tall because that is what the layout needs. It was
  660, which left a hand's width of empty panel under the last row and read
  as a dialog with something missing from it.

## 2026-08-18 — Trinity keeps a post instead of keeping up

She used to follow. Past two metres she'd abandon her spot and come after you,
and wherever she stopped became the new spot. That solved something real — a
guide bolted to one tile of the bedroom is no use the moment you walk into the
arcade — and created something worse: she was on your heels everywhere, which
means she was in the way everywhere. Between you and the wall you were reading.
Between you and the cabinet you were playing.

The fix keeps the half that mattered. **She has a post per room**
(`GUIDE_POSTS` in main.js), the room tells her which one when you cross over
(`guide.relocate`), and she walks there and stands there. Inside a room she
never moves toward you at all. You go to her, which is how it works with a
person standing where you can see them.

Three rules in the tick, in priority order, because each outranks the one
under it:

1. **Personal space.** Come inside 1.15 m and she gives ground — straight away
   from you at 1.9 m/s, faster than you close, through the same axis-slide as
   everything else so she backs along a wall instead of into it. This is what
   "in the way" actually meant, and it's now the only motion of hers you can
   cause. She wanders back afterwards because the post never moved.
2. **Travel.** She's not on her post, so she goes to it — the post, not you.
   Same doorway steering as before (`fx.waypoint`), because aiming at a spot
   on the far side of a wall only ever finds wall.
3. **Attend / amble.** Unchanged.

`_blinkNear(player)` became **`_blinkTo(post)`**, and the important part is
what it no longer does: it used to overwrite `home` with wherever she landed,
which is exactly how she ended up living wherever she happened to give up.
The post is the thing she is trying to REACH; nothing about failing to reach
it should redefine it.

**The room switch is hysteretic** on the same `arcadeZoneLevel` ramp the sound
uses — over 0.62 is the arcade, under 0.38 the bedroom, and in between she
keeps whichever she had. A bare `>= 0.5` would have her pacing back and forth
through the doorway while you stood in it.

**Where the arcade post is, and how it was picked.** The first spot chosen by
eye put her floating directly over the smoking table, close enough that her
click box shadowed the ashtray. So it was picked by sweep instead
(`/tmp/metro-smoke/guidespot.js`): every walkable tile fully inside the arcade,
excluding the walking lane in from the bedroom, needing eight-of-eight
walkable neighbours at 0.7 m and the largest clear radius to any blocker or
clickable in the room. `(-6.25, 0.75)` won with 2.03 m of clear air, three
metres in from the opening and a metre off its centreline — you see her on the
way in without her standing in the way of it.

## 2026-08-18 — the phone gets a slow walk, and taps go round the furniture

**A linear stick has no slow walk in it.** The room is 3.1 m/s wide open and
the move stick handed that straight through, so every deflection past a nudge
was a march — there was no way to ease up to the notes wall and stop, and no
way to line yourself up on the podium. Worse, there was no deadzone: a thumb
resting on the pad without asking for anything still crept you across the
room. The stick now cuts a deadzone (0.14), rescales what's left back to a
full 0..1 — miss that step and the deadzone quietly steals your top speed —
and bends the response `^1.6`. Half a throw is now 0.77 m/s, an amble; the
rim is still the full 3.1. Shaping is applied to the MAGNITUDE and never the
components, because bending x and y separately swings the heading off your
thumb — a diagonal press would no longer walk you diagonally.

**Press-and-hold was a dead stick.** The deflection was only ever read in
`pointermove`, so a thumb that landed off-centre and held still — which is
exactly what you do when you just want to walk forward — sent no event and
you stood there pushing nothing. Down and move now share one reader.

**Two things had to stay raw.** The nub is drawn from the thumb, not the
curve: a nub that lagged your finger inside the deadzone would feel like the
stick was sticking. And the gym's boost fires on `joy.mag`, the raw throw,
because it means "shoved to the rim" — reading the shaped value would have
silently moved that threshold to 0.95 without anyone touching the number.

**Tap-to-walk stopped dead at the first thing in the way.** Point past the
armchair and you got 0.45 s of walking into it, then nothing — which reads as
the tap having failed, not as the room having furniture. Two fixes. The stall
detector was asking "did `x + z` change", which is wrong twice: sliding along
a 45° wall moves you a metre and reads as frozen, and any sidestep reads as
progress. It now tracks the closest we have ever been, the only thing that
means arriving. And when we genuinely stall, we probe 1.6 m out to each side,
take the opening that lands nearer the spot, crab that way for 0.7 s, then aim
at the target again and see if the corner is behind us.

**Measured, not guessed.** 240 genuinely blocked routes in the bedroom and
arcade, then re-validated on a different sample (other grid offsets, 2.5 / 5 /
7 m trips) so the tuning wasn't just fitted to the set it was tuned against:
**73/69/72% → 86/82/77%**. Split by difficulty, routes solvable by a single
sidestep now complete 82% of the time; routes that genuinely need a path
around a wall sit at 32% and always will — this is a local sidestep, not a
planner, and it is not pretending otherwise.

The probe distance was the whole ball game and 0.9 m was not enough to see
past the furniture: 0.9 → 68%, 1.3 → 76%, **1.6 → 80%**, 1.9 → 74%. A longer
detour (1.0 s) and a bigger budget bought zero extra arrivals and 1.1 s more
wandering, so both stayed where they were.

**Giving up has a budget now, and it's the walk itself.** A flat cap is the
wrong shape — an eternity for a spot two metres away, mean to one across the
arcade — so it's `2 × distance / speed + 1.5 s`. That also catches the failure
no stall timer can see: grinding along a wall at a shallow angle, gaining two
centimetres a step, technically progressing, going nowhere. Worst-case trips
went 12.0 s → 3.1/4.7/6.0 s by distance, and a tap that can't be reached now
costs about a second before it hands you back the wheel. A second, non-refilling
detour budget backs it up, because the per-stall budget is refilled by progress
and a route that gains two centimetres between every obstacle can refill it
forever.

## 2026-08-18 — the readouts become icons, and move up

**The words were being sliced in half.** On a portrait phone the cat pill was
clipped to 34vw and the flight strip to 30vw, so "fed 100% · hydrated 100%"
became "fed 100% · hydrated…" and half a flight number went with it. Measured
on a 390px screen: the cat pill ended at 138px and the strip began at 137. They
were overlapping.

Both readouts are icons and numbers now. A bowl, a droplet, a litter tray when
it needs one, a person for the headcount. Nobody needs the word "hydrated" next
to a picture of water, and an empty bowl pulses red instead of announcing
itself in a sentence too long to finish reading.

**And in portrait the flight strip gets its own row.** Three things do not fit
across 390px, and clipping the least-fitting one was the wrong answer. It drops
below the pills, full width, and the aircraft type code comes back because
there is finally room for it. Landscape has the width for three lanes and keeps
them.

**Both pills sit at the top on desktop too**, where the eye is, rather than
along the bottom edge where browser chrome creeps up.

## 2026-08-18 — the room warms up before you walk in

Metro's idea, and the right one: the first few seconds inside were stuttery,
so load everything up front like a game does.

**What the stutter actually was.** three.js compiles a material's shader the
first time it is rendered and uploads a texture the first time it is sampled.
Measured: 25 shader programs and 219 textures were arriving one hitch at a time
while you walked. None of that work is avoidable, but WHERE it is paid is a
choice.

`world.warmup()` now pays for it against the login screen — `compileAsync` over
the whole scene, then every texture uploaded in chunks on timers so the live
shader title keeps running. A thin bar under the enter button says what it is
doing. `[enter]` waits for it, and a press made too early is remembered and
opens the door the moment it is ready, so nobody has to press twice.

Measured after: **25 programs compiled during play, now 4** — and those four
are the background models, which each warm themselves before joining.

**What it deliberately does NOT wait for.** The first build blocked on the GLB
models too, and on a throttled phone that was eighteen seconds of somebody
watching a progress bar, which is worse than the stutter it replaced. They are
~2MB of cosmetic upgrades over procedural stand-ins that already look right, so
they stream in behind the door now. Same throttled test: **0.8 seconds.**

## 2026-08-18 — the phone stops cooking

Reported as "my phone gets really hot on the website". Heat is sustained load,
not a stutter, so the question was what runs continuously rather than what
runs slowly. Measured before touching anything.

**The loop was never capped.** `setAnimationLoop` runs at display refresh, so a
120Hz iPhone was drawing the entire room 120 times a second. Nothing throttled
it. On touch it now renders at half refresh (30 on a 60Hz phone, 60 on a
ProMotion one) and never in a headset, where a dropped frame is a lurch rather
than a hiccup.

**The rug was costing three renders a frame.** The KuKo floor ping-pongs two
512×512 half-float targets, and it ran every frame whether you were standing on
it, in the arcade, or facing the other way. At 120Hz that is 63 million
fragment invocations a second for a decorative rug. It is now gated by distance
and steps at its own rate, 12Hz on touch and 30 on desktop. Nobody counts a
cellular automaton's generations; they look at a rug.

**Shadows off on touch, pixel ratio 1.5 → 1.25.** Two shadow passes for a
stripe of sun on the carpet is a desktop luxury.

Net on an emulated phone: renders per second went 90 → 50 near the rug and
**90 → 30 anywhere else**, one pass per frame instead of three. Desktop is
deliberately untouched: full shadows, full resolution, uncapped.

Two things found while in there. The rug's own shader never got its clock —
`matA` and `matB` were advanced every frame while `floorUniforms` sat at iTime
0 forever, so two expensive passes fed a surface frozen at creation. Fixed. And
the rug renders BLACK in every headless screenshot, which is not a bug: this
ANGLE context reports `OES_texture_half_float_linear` false, and sampling a
half-float texture with linear filtering it cannot do returns black. Real
devices have that extension. Written into CLAUDE.md so the next session doesn't
chase it.

## 2026-08-18 — the radio is on the rack, not the desk

Metro caught it: she was telling people the radio was on the right-hand end of
the desk. It is on top of the 12U rack, which is a separate thing on casters
standing beside the desk. Same pass had the telecaster "stood beside" the desk
when it is on the FLOOR between the desk and that rack.

How the crib went wrong is the useful part. `laRadio.group.position.set(0.15,
0.68, -0.1)` followed by `rack.add(laRadio.group)` is a LOCAL offset inside the
rack, not a world position. Reading the numbers without reading which group
they were added to turned a rack into a desk. The note in lines.js now says so
in those words, because "be careful" is not a check.

Two lines re-rendered, 507 characters, because a clip is named for a hash of
its own text. Nothing else was touched and nothing else was paid for.

## 2026-08-18 — Trinity gets a new voice, and the tour she was written for

**The blocker was never credits.** The account had 9,000 characters sitting
unused. Her voice was Janet, a `professional` voice from ElevenLabs' library,
and library voices need a paid plan for API access. Credits and voice tier are
separate rules; we were passing one and failing the other, which is why "I have
plenty of credits" and "402 payment required" were both true at once.

Worth recording: her clips were rendered on 13 and 16 August, and that free
billing period began on the 13th. So the plan did not lapse. The rule tightened
underneath us, some time in the two days before the 18th.

**She is Lily now**, a premade voice, which carries no such restriction. Her
WHOLE script re-rendered, not just the new lines: 43 clips, 5,456 characters,
inside the free allowance with 4,511 to spare. Re-rendering everything was the
point. Leaving 29 old clips in the previous voice would have made her sound
like two people, which is the exact fault the last pass removed.

The voice id lives in `tools/voice/render.mjs` rather than an env var on
purpose. A hidden override is how a later session renders half her lines in
somebody else's voice.

**And the tour she was written for is finally in.** Nine ordered steps that say
WHERE things are, with the positions read out of the running world rather than
guessed: the radio at the right-hand end of the desk under the window, the
telecaster stood beside the keys, the drum pads in the far corner, the arcade
doorway last. She skips a step you already did for yourself and acknowledges it
instead, so doing the thing is more interesting than being told about it.

## 2026-08-17 — Trinity shows you the room, in order

**She was changing voice mid-conversation.** Not random: every line has a
pre-rendered mp3, and `speak()` fell through to the browser's own synth
whenever the clip manifest hadn't landed yet. `loadClips()` was fire-and-forget
at boot, so clicking her in the first second got the robot and clicking her
later got the recording, and it sounded like two different people. `speak()`
now WAITS for the manifest when a clip was asked for. The load always settles
(an empty set on failure), so the synth stays a genuine fallback instead of a
race, and a line superseded mid-clip no longer restarts itself in the wrong
voice.

**A burst of taps used to start a line per tap**, each one killing the last
before a word got out, so she stuttered and tore through the script. One line
per 420 ms now; the extra taps do nothing rather than stack.

**And she walks the room in order.** She drew at random before, which meant a
first visitor could be told about the lava lamp and then pointed at the arcade
before touching a single thing in the room they were standing in. The arcade is
a door OUT of the bedroom and it belongs at the end. The order is now: the walls
(the whole point of the place), the radio, the instruments, the computer, the
window and the real LAX traffic, the light, the cat, and only then the way
through. Position is remembered per browser.

She also skips what you already found. Post a note or switch the radio on and
she won't walk you to it. The room reports ten different actions and she reads
them, which is the difference between a script and someone looking at the room.

**Not done: the wording.** A richer set with real directions in it ("on the desk
under the window, right hand end") is written and ready to go, but each line is
an mp3 keyed to a hash of its own text, and the ElevenLabs account is on a free
plan that refuses this voice over the API (402, paid_plan_required). New wording
would fall back to the synth and she would change voice mid-tour, which is the
exact fault this pass removes. Restore the plan, run
`node tools/voice/render.mjs`, and the wording improves in one edit.

## 2026-08-17 — you can see the room, and you can point at the floor

Reported as "people have a hard time moving around, especially in portrait."
The controls turned out to be the second problem.

**The field of view was 37 degrees.** A three.js FOV is VERTICAL, so on a tall
narrow phone the horizontal view collapses: 72° vertical at a 0.46 aspect is
37° across, against 104° on a desktop. You could not see a door, a wall, or the
floor in front of your feet — and no control scheme fixes not being able to see
the room. The camera now solves its vertical FOV from a target horizontal one
(clamped 72–100, because pure Hor+ wants 140° vertical down there). Wide screens
land on the old 72 and are untouched; portrait opens to ~58° across with far
more floor under you. Recomputed on resize, so turning the phone works.

**Tap the floor and you walk there.** A stick is a thing you have to learn;
pointing at the ground isn't. A tap that doesn't land on anything with a job
becomes a destination: the ray meets the ground plane, `isWalkable` decides
whether that spot is real, and you drive there — TURNING as you go. The turn is
most of the value, because the hard part on a phone was never the walking, it
was aiming the camera first. A ring lands where you tapped so it's clear it
registered. Any joystick, key or look-drag takes control straight back, and
walking into something gives up after half a second instead of grinding.

Touch only (a desk has WASD), and the rooms that own their movement — zero-g,
the gym's court — are left alone. Verified on an emulated iPhone: tap ahead
walked 2.22 m and stopped on arrival, a tap to the left turned 28° toward it, a
tap at the ceiling did nothing, and the joystick cancelled it instantly.

## 2026-08-17 — other people stop being silhouettes

Reported as an Android bug ("she could only see my eyes, not my body") and it
turned out not to be Android at all. It reproduced first try in headless
Chrome.

**Why.** A figure is ~27 `MeshLambertMaterial` parts, and in this world all room
light comes from the window. Stand anywhere the window doesn't reach and every
one of those parts renders pure black. The face and the shirt logo are
`MeshBasicMaterial`, so they light themselves and keep showing — a black
silhouette with a pair of floating eyes, which is precisely what she described.

**Fix.** Each avatar colour now carries an `emissive` floor of itself. It costs
nothing against the light budget (it isn't a light), can't leak through a wall,
and survives the toon pass, which is the same trick the bathroom tile uses on
its corners.

It took two parts. A share of the colour alone (30%) still left dark clothing
dark, because a share of near-black is near-black and the default fit is nearly
black — so the torso and legs stayed a silhouette while the skin came back. A
small absolute lift on top is what makes a black tee read as a shape. The share
is what keeps it that person's colours instead of a uniform grey.

Checked in three lightings: the dim bedroom, the bedroom with the blinds open,
and the arcade under neon. Reads in all three, washed out in none.

## 2026-08-17 — the mic stops feeding back

**Why it echoed.** Peer voice is decoded into the WEB AUDIO graph, not an
`<audio>` element. The browser's `echoCancellation` constraint was switched on
the whole time, but it can only subtract what it knows it is rendering, and on
phones Web Audio output is generally not in that reference signal. So the
canceller was on and blind: your voice left their speaker, their mic heard it,
and it came back to you.

**Two guards in voice.js, neither needing ML.** A GATE that refuses to transmit
a chunk which never rose above speech level, so room tone and a distant talker
never go out at all. And a DUCK: in open-mic mode, nothing transmits while a
peer's voice is actually leaving your speaker. A feedback loop needs both ends
live at once, so keeping one end quiet means it cannot start. Push-to-talk is
exempt from the duck on purpose — you are holding a button, you mean it, and
you can hear the result and let go. The gate fails OPEN if the analyser never
built: a gate that cannot measure must not be the reason nobody can talk.

**The UI was half the bug.** A quick TAP on the mic button locked it open,
which on a phone is the easiest gesture to perform by accident. Hold-to-talk is
the default now; leaving it open takes a deliberate double-tap and says out loud
that it wants headphones. If the duck swallows five chunks in a row, the room
says so once rather than just going quiet on you.

Verified headlessly with a fake capture device: 4 chunks suppressed while a
peer was audible, 1 sent, and transmission resumed once they went quiet.

## 2026-08-16 — the planes come back through our own door

**The flight strips had stopped, and it wasn't our bug.** airplanes.live now
answers 403 with "contact us at… include a link to your project" — the free
endpoint is gone. Both obvious replacements, adsb.lol and adsb.fi, serve the
data happily and send NO `access-control-allow-origin`, so a browser on
whoisthemetro.com cannot read either one directly. That's the whole reason
CLAUDE.md said they weren't options.

So there's a `planes` edge function now: one hop, server-side, that returns
the airplanes.live shape whatever it actually talked to — so `planes.js` kept
the parser it already had. It is deliberately NOT a general proxy: the
coordinates are baked in, so the only sky this URL can ever return is the one
over the bedroom window. Two upstreams tried in order, because the thing that
just happened is a free feed disappearing without warning, and a 60-second
shared cache so a crowded room costs the upstream what one person does. Every
upstream down returns an empty list rather than an error, and the world flies
its own ambient jets exactly as it always did.

**The strip left a ghost of itself on phones.** It hid by sliding up on
`transform` alone, which moves the text without un-rendering it — and on a
phone that left a sliver of the last callsign stuck near the top of the
screen. It fades and goes `visibility: hidden` now, and the content is emptied
once it's off screen. Two independent reasons for it to be gone.

**The HUD was portrait-only.** The mobile layout keyed on
`orientation: portrait`, so turning the phone sideways dropped everything back
to the desktop arrangement and the cat readout fell to the bottom-left, under a
thumb. It keys on `pointer: coarse` and a width now — a phone is a phone
whichever way you hold it. Three lanes across the top: cat hard left, headcount
hard right (it used to be bottom-right, in the joystick's way), flight strip
centred between them where it can't collide with either.

**And the cat is off the keyboard.** Walking the keybed was 18% of everything
it chose to do, which is charming roughly twice. The behaviour is gone rather
than suppressed — the pick, the state, and the pacing that went with it.

## 2026-08-16 — the computer tells you what's new

**Type `new` at the desk computer and it tells you what's changed, by day.**
"today", "yesterday", then dates, three days at a time with `new all` for the
lot. `changelog`, `whatsnew` and `updates` all reach it, because those are what
people actually type, and the boot banner says it's there.

The copy lives in `assets/js/whatsnew.js` and it is a TRANSLATION of this file,
not a copy of it. This log is the builder's: long, technical, full of the
reasons a thing was done a particular way. That one is a visitor's: one plain
line per thing, no jargon, no file names, nothing about how it works. The rule
that keeps it worth reading is written at the top of it and in CLAUDE.md — a
change nobody could notice from inside the room does NOT get a line. Padding it
with invisible work is how it turns into noise.

Trinity points at it now, and the terminal points back at her.

## 2026-08-16 — the bedroom stays in the bedroom

**Walk into the arcade and the bedroom goes quiet.** The instruments were
already gated, but four other things weren't and nobody had noticed: LA coming
in through the window (traffic, horns, the jet going over), the rain, the room
tone, and the LA radio, which faded with distance but was still playing from
the doorway. Every other room turns those off on the way in — the club and the
gym both do — but the arcade isn't a transition, you just walk through a
doorway, so nothing ever fired.

There are two scopes now, and the difference is load-bearing. `bedroomSound`
means the origin CLUSTER, bedroom and arcade together, and the bartender and
the basketball hoop keep it because they live in the arcade and must be heard
there. `bedroomOnly` is the bedroom itself. The cat moved to the second one:
its voice used to carry through the doorway on purpose, and doesn't any more.

The two continuous beds get a boundary watcher rather than a transition, with
hysteresis on purpose — in at 0.6, out at 0.4 — because `setRain` tears its
nodes down and a single threshold would thrash them while you stood in the
opening. It re-asserts on the way home too: the lift comes back into the
ARCADE and every room's exit turns bedroom tone back on as it goes, so
returning from the venue would otherwise start the bedroom humming while you
stood at the cabinets, with no crossing left to fire. `ambience.audioDebug()`
reads the gain nodes, because room scoping is the one thing here you cannot
check in a screenshot.

**The cat stopped pacing the keybed on a loop** — and it was the collision fix
from the day before that caused it. The desk rect runs z −3.3 to −2.38 and the
cat's keybed perch sits at −2.45, inside it. The rule let the cat IN (a rect
holding its destination stays open) and then refused every step OUT, because
each one still landed inside. So it wedged, gave up, sat, picked the keys
again, forever. It looked like it was stuck on the pedalboard because that's
the edge it was pressing against. The rule that was missing: standing inside a
rect means every direction is out. These stop the cat entering furniture; they
must never stop it leaving.

**The MIDI keyboard is a movable prop.** It's two meshes with two jobs — the
chassis is the piano-voice selector, the strip is what you play — so
registering the strip alone picked up the keys and left the keyboard behind.
They're one group now via `attach()`, which re-parents without moving
anything. The cat's perch is derived from the keybed's live world position
rather than written down beside it, so pulling the keyboard out doesn't leave
the cat pacing thin air where it used to be.

**Trinity introduces herself wherever she's standing.** Her one introduction
was bedroom-flavoured — it offered you the notes wall — so meeting her in the
arcade opened with a description of a room you weren't in. There's an arcade
introduction now that makes the same point (the place is alive, it remembers,
what you leave outlasts you) with the high scores instead of the notes. She
still only introduces herself once: walk back to the bedroom afterwards and
she carries straight on. The bedroom crossing line stopped saying "back in the
bedroom" for the same reason — these fire on any crossing, including the
first, in whatever order you happen to walk it.

**And her voice key stopped evaporating.** It had been living in the session
scratchpad, which belongs to one chat and is deleted with it — so the key
vanished and no parallel chat knew one existed. It's in `~/.config/metro/`
now, outside the repo (this one is public) and outside any session;
`tools/voice/render.mjs` reads it itself, so any chat just runs the tool.

## 2026-08-15 — a radio DJ between the songs

**Mall radio needs a voice, so there's one.** Six lines, rendered once to mp3
by `tools/voice/render-dj.mjs` the same way Trinity's script is — one voice for
everybody, no key in the client, no per-visit bill, and a clip named for a hash
of its own text so editing a line orphans one file and mints one new name. He's
a separate script from her on purpose: different voice, different settings
(style up and stability down, because he IS a performance where she deliberately
isn't), different folder. Her pipeline is not a thing to risk for a gag on a
ceiling speaker.

He comes out of the SAME driver as the music — the same highpass, honk, lowpass
and soft clip, the same tiled-room convolver, the same distance and the same
wall-muffle — because a voice that didn't share the speaker wouldn't be coming
out of the speaker. The music ducks to 0.35 under him and comes back after,
which is what radio does and the difference between a voice and a voice
fighting a song.

He speaks when the loop wraps, and only if somebody is close enough to hear it:
the loop runs whether the room is occupied or not, and broadcasting to an empty
bathroom is just a wasted decode. Lines are drawn from the same shuffle bag the
toilets use.

**He's rendered.** Six clips, 184 KB the lot, 22 kHz mono at 40k — everything he
says goes through a 3.6 kHz lowpass at the far end, so shipping 44.1 kHz stereo
would be paying to send detail the room throws away.

The key that renders him now finds ITSELF, from `~/.config/metro/voice.env` —
outside the repo (this one is public, so a key inside it is one `git add -A`
from being published) and outside any one session, which is where the last one
died. `render-dj.mjs` reads the same store `render.mjs` does: one key, one
place, every tool and every chat. If it's ever missing there's no manifest, and
with no manifest he simply stays quiet — the room is not broken by a missing
gag.

## 2026-08-15 — there's music in the bathroom now

**A song on a loop out of a ceiling speaker.** The chain that makes it sound
like one is almost entirely SUBTRACTIVE — a mall speaker isn't a small hi-fi,
it's a 4-inch driver in a ceiling tile. Highpass at 360 so there's no bass, a
+5 dB peak at 1.65k for the boxy honk, a lowpass at 3.6k so there's no top, and
a soft clip for the tired little amp behind it. Nothing in there adds anything.
It runs through the same convolver the toilets do, because it's in the same
tiled room and would sound wrong dry next to them.

**It's quiet on purpose.** The ceiling is 0.032 — about −30 dBFS, a thirtieth of
a flush. It started at 0.085 and that was still too present: the test isn't
whether you can hear it, it's whether you notice the room has music rather than
noticing the music. Anything you can follow the tune of in there is too loud.
The DJ came down with it but not as far (2.4× the bed rather than 3.2×) — a
voice still has to clear what it's talking over, and at the old ratio he'd have
been shouting over a whisper.

**And it's positioned.** Level falls on real distance to the room, and a second
filter closes as you leave: sound through a wall doesn't just get quieter, it
gets DULLER, and losing the top is most of what makes it read as coming from in
there. Measured walking out — full and open at 3.6 kHz inside, 0.068 and 2.6 kHz
at the door, 0.023 and 705 Hz a few paces down the hall, gone by the far side of
the arcade. It loads and starts only once you're within about 7 m, so a visit
that never opens that door never fetches it.

## 2026-08-15 — you can write on the bathroom walls

**Click a wall or a stall panel and the pointer unlocks; from there it's a
drag.** Drawing with a locked crosshair would mean steering your whole head to
make a letter. Seven colours, strokes go out live over presence, and the wall
persists the way the blinds and the lava lamp do — as a room flag.

Walls and stall panels only. The mirrors, the floor and the ceiling are simply
never registered as surfaces, so a ray that lands on one isn't a place you can
write and there's no special case anywhere. The mirrors needed one extra thing:
they're click-SOLID now, like doors and furniture, because a ray aimed at glass
otherwise passes straight through and lands on the tiled wall behind it — you'd
have been writing on a surface you couldn't see.

**Two bugs the test caught that looked fine on screen.** Surfaces were keyed by
mesh uuid, and three.js mints a fresh uuid every build — so a reload loaded
yesterday's writing into surfaces that no longer existed and painted nothing at
all, while still reporting the right stroke count. They have stable names now.
And u/v come from the LOCAL hit point rather than `hit.uv`: a BoxGeometry gives
every face its own 0..1 with the orientation varying per face, so trusting it
would flip and rotate a tag depending on which side of a stall door you wrote
on.

**Right-click lifts one stroke off the wall.** Undo is strictly last-first,
which is no help when the tag you regret is an old one and you'd rather keep
everything you've drawn since — so right-clicking picks the nearest of YOUR
strokes under the pointer and takes just that one. Nearest segment wins and the
later stroke breaks ties, so where they overlap you get the one you can
actually see. Other people's are never candidates.

**Undo and erase.** Undo steps back your last stroke (⌘Z / Ctrl-Z too); erase
takes everything you've written in the room. Both only ever touch YOUR
strokes — other people's writing isn't yours to bin — which meant every stroke
now carries a short id and a short author. The id is what goes over the wire:
"the last one" is meaningless to a peer whose list is in a different order.
Because your uid lives in localStorage and every stroke carries it, undo keeps
walking back through work from earlier sessions too, and stops when nothing on
the wall is yours. Erase arms on the first press and fires on the second rather
than opening a confirm dialog, because a modal on top of an unlocked pointer mid-drawing is
worse than the mistake it prevents. Strokes saved before this shipped have no
author, so nobody owns them and nobody can rub them out — `scrubWall()` still
takes the lot.

Each surface gets its own transparent overlay carrying its own canvas, built
lazily on the first stroke that lands — a bathroom nobody has written in costs
nothing. Strokes quantize u/v to a byte, which is what keeps a whole wall of
them small enough to sit in a flag. 400 of them, oldest scrubbing off first,
and `METRO_DEBUG.scrubWall()` wipes it: it's a public wall on a public site and
the cap is a bound, not moderation.

## 2026-08-15 — the selfie mirror comes off the wall

The framed panel by the bar rendered a live "you" into a 40 cm off-screen view
and opened the outfit picker when you clicked it. The podium does the same job
at full size, in a corner built for it, with a figure you can turn round by
hand — so the mirror was a second door into a room that only needed one, plus
an extra render pass every frame you were anywhere near the arcade. Gone:
`mirror.js`, `world.mirrorAnchor`, its click target and aim tip, and the
`where` argument on `openPicker`, which now only ever means the podium.

(The bathroom's mirrors are a different thing and stay — those reflect the room
you're standing in.)

## 2026-08-15 — the toilets work, and the room sounds like tile

**And they're a lot quieter.** They were playing at −1.4 dBFS — essentially
peaking, which is why a flush startled you rather than amused you. −14 dBFS
now, a 12.6 dB cut, still 16 dB clear of the music bed because a flush should
be an event and the music shouldn't. The level is ONE constant in ambience.js
now (`FART_LEVEL`) with the call sites passing a relative 0..1 for how far off
you are and whose it is — it had been 0.85 written out across three call sites,
which is exactly how a level drifts apart: one gets tuned and the others don't.

**27 one-shots, and you'll hear all of them before you hear one twice.** The
toilets are click targets now — a fat invisible volume around each, because a
bowl is a stack of small cylinders and clicking one of those at walking pace is
a game of darts. The pack is drawn from a shuffle bag: all 27 play before any
repeat, and a fresh bag never opens with the one you just heard, since the seam
between bags is the one place a repeat could still land and exactly where you'd
notice it. Half a megabyte, so it loads on the first click rather than on the
way in — most visits never open that door. Everyone in the room hears it; a
joke only you can hear isn't one.

**The room has a reverb, and it's synthesized like everything else here.** A
tiled room is an easy impulse response to describe: a handful of discrete slaps
in the first 50 ms, which is where the ear gets the wall distances from, then a
diffuse tail kept deliberately BRIGHT — tile reflects high frequencies instead
of eating them, and that hard ringy quality is the whole character of a public
bathroom. It's a send bus built on first use, and it's shared: the farts go
through it, and so does anyone talking.

**Voice reverb follows the SPEAKER, not you.** It's a send on each speaker's own
chain rather than one flag on the bus, driven per frame from where everyone is
actually standing. Someone talking from the stalls sounds like it while the hall
outside stays dry, and you hear the difference through the open door.

**And the lighting went neon.** Magenta and cyan overhead on the arcade's own two
colours, violet and ice washing the back wall, a cove line along both long walls
and a hard line under every basin. Lights make pools;
lit EDGES are what sell a room like this, and those are MeshBasic strips that
cost no light and can't leak anywhere. Two things had to move with it: the pale
grey ceiling was the one surface still reading as a hospital and went dark
violet, and the porcelain had to carry itself — the vanity bars point away from
their own wall (they have to, to stay out of the hall), so the basins under them
went black until their emissive came up.

## 2026-08-15 — one fit, five pairs of shoes

**The jacket and the dress are gone, and so are shorts and skirts.** At this
polygon count a "jacket" is a torso with two dark stripes down it — it was
never going to read as a jacket, and pretending otherwise just spent options on
something nobody could see. There's one fit now: a tee and trousers, each its
own colour.

**What replaces them is shoes**, which are the one thing on a figure this size
you actually read from across a room. Five pairs — **sneaker, hi-top, chunky,
platform, boot** — in any of ten colours, and the colour you pick is the WHOLE
shoe, flat: sole, upper, toe cap, collar, one material. Two earlier passes gave
the sole its own colour and then its own shade, and both read as a band stuck
under the foot. The shape comes from the geometry, not from a second colour.

A platform genuinely makes you taller: the shoes are built at floor level and
the whole rest of the person rides in a group lifted by whatever the pair adds
underfoot, so the sole raises you instead of swallowing your ankle.

Two things had to change for any of it to be visible. The trouser leg was
**wider than the shoe**, so the hem hung over it and all you saw of a red hi-top
was a sliver of sole on the floor — the ankle tapers hard now. And every collar
and shaft has to be wider than the shin it sleeves, or it renders inside the leg
and shows nothing at all.

**The slim build's neck was floating.** A capsule's height is length + 2·radius
and the radius rides the build, so a fixed length put the slim torso's top 3 cm
lower than the average one — with the neck still pinned where it always was. The
trunk's length is solved from the radius now, so the shoulders land on the same
line for every build. While that was open the torso lost its rounded bottom too:
a capsule's lower cap tapers to a point below the waistband and hung out between
the legs like a shirt-tail. It's a trunk with a dome on top now — flat hem, and
the waistband caps it.

## 2026-08-15 — no more .glb, and a body that hangs together

**The whole bring-your-own-avatar path is gone.** The wardrobe overlay, its
CSS, `avatar-glb.js`, `store.uploadAvatar`, the `avatar` field on presence,
`identity.avatar`, the GLB tier in ghosts.js and the stanchion that had just
been built beside the podium — all out. Everything in this world is made of
primitives and the people in it are part of that; a scanned mesh standing in
the arcade was always going to look like a visitor from another renderer.
ghosts.js has two look tiers now, blocks and the glow-blob. (The Supabase
`avatars` bucket is still in `site.sql` with nothing writing to it.)

**The torso was too tall and the arms were tucked into the hips.** A capsule's
top cap IS its shoulders, and the old one ran up to 1.35 — under the chin, no
neck showing — so the arms hung off a dome with no shoulder line in it. The
torso now stops at 1.19, which is where the neck starts and where the arms
hang from. The arms themselves were tilted INWARD by a sign error (`-sx` swings
a hand into the hip; `sx` swings it out) and now splay 0.22 rad, which is what
it takes for the forearm and hand to clear the widest part of the body and the
belt under it. Shoulder joints stay buried in the torso cap, because an arm
that starts clear of the body reads as detached.

## 2026-08-15 — the bathroom mirrors actually reflect

**Both mirrors, one render pass.** They hang on the same wall facing the same
way, so the mirrored camera and the texture it produces are identical — the
two only differ in which part of it they sample. Sharing works because the
vertex shader projects world position rather than baking each mirror's own
model matrix into the texture matrix, the way three.js's Reflector does.

It's deliberately cheap. The target is 320x180 and reads as soft glass, which
is right for a cel-shaded room with no fine detail to lose. The virtual
camera's far plane is 12 m — the mirror faces into a sealed 4.2 m room, so
there is nothing beyond the back wall it could ever show. And the pass is
driven from `onBeforeRender`, so it runs only when a mirror is on screen: walk
out and it costs nothing, with no position test to keep in sync. A time guard
caps it at 30 Hz and makes the second mirror reuse what the first rendered.
**Frame time is unchanged with both mirrors in view** — 60 fps, same as the
empty room.

**And you're in it.** The point of a mirror is to see yourself, and first
person has no body in the scene — the reflection was showing an empty room you
happened to be standing in. There's a second copy of your figure now (the
podium keeps its own, and one node can't stand in two places) that rides the
camera: your position, your facing, your current look, rebuilt whenever you
change it. It's tagged onto the reflection layer ONLY, never layer 0, so the
main camera physically cannot render it — there's no way to walk into the back
of your own head, and it costs nothing anywhere else because the only camera
that draws that layer is the one that runs when a mirror is on screen.

**Which meant the mirrors needed their own light.** The wall-washers point away
from the entry wall, so the strip where you actually stand was the dimmest part
of the room and the figure came back a black silhouette against the lit room
behind it. That wall couldn't carry a light before — it's 24 cm off the hall
and a leash short enough to stay home wouldn't reach the floor — but AIMED
works where leashed doesn't: a vanity bar over each mirror, tilted away from
the hall by more than its own half-angle. It lights you, and it lights the
basins, which had been the dimmest corner of the room since the day it was
built. (Its emitter sits below its own housing, incidentally — level with it
and the spot lights the fixture at point-blank range and blows a white hole in
the middle of it.)

**Getting there cost four wrong answers**, all now written into CLAUDE.md.
Reflector's oblique near plane blanks the target when you stand square to a
mirror, which at a row of basins is most of the time. `renderer.clippingPlanes`
fixes that from every angle but is global renderer state — set inside
`onBeforeRender` it re-clips everything drawn after the mirror, and the room
loses its own walls. Clipping also discards fragments while still submitting
geometry: 534 draw calls standing at a basin, because the whole hall was still
going through the pass. Object-level layer culling is what actually makes it
cheap, and it renders black until you remember that lights are collected
through the same camera-layer test as meshes. And the last one: the mirror's
own frame sits *behind* the glass, so the virtual camera was staring at the
back of a steel slab — a black band straight across the reflection.

## 2026-08-15 — a podium in the corner, and you can turn yourself round

**The creator has somewhere to stand.** The mirror shows you a picture of
yourself, 40 cm wide, in a frame. The podium is you at full size, standing in
the room — in the corner nearest the smoking tables, the one stretch of that
hall nobody had a use for. It sits on the 45° out of the corner and faces the
room, so there's no angle you can come at it from where you're looking at its
back: a curved backdrop with neon down both open edges, a two-step plinth with
a lit rim, YOUR LOOK overhead, and a spotlight straight down on it.

It shows the look everyone else sees and turns itself slowly, because a figure
that never moves reads as furniture. Click it and the creator opens on it.

**You can drag it round.** Hold the mouse down anywhere on the view while the
creator is open and the figure turns — 300 px of hand is half a turn, so the
back of your head is one flick away. It's plain clientX deltas rather than the
`dragLock`/`movementX` path the studio's knobs use: the pointer is already
unlocked in the creator because the panel needs it.

**Two walls, 70 cm away.** The backdrop is an arc, and the thing that hit the
walls wasn't its back but its ENDS — at ±1.05 rad they swing out nearly to the
podium's sides, and the first version put both of them through solid brick.
The light is a spot pointing almost straight down: from 3.3 m, every direction
inside a 22° cone lands on the plinth, and the nearest thing on the far side
of either wall is 2 m out horizontally. Aimed away beats leashed.

## 2026-08-15 — the block avatars get a body, and hair that isn't a swim cap

**The hair was the complaint; the diagnosis was geometry.** Every style was a
smooth `SphereGeometry` cap sat on a smooth `SphereGeometry` head. Two
concentric spheres have no edge between them, so it read as a swim cap — and
"long" was an open-ended cylinder, which is to say a tube. Colour and polygon
count were never going to fix that. Three things did:

- **The crown is tipped back.** A sphere cap's rim sits at one height the
  whole way round and real hair doesn't: high at the forehead, low at the
  nape. Rotating the cap back ~0.3 rad buys both at once, which also retired
  the separate nape patch that was making everyone look hooded.
- **The hairline is locks, not the rim.** Five-sided tapers laid across the
  brow at different angles, with a part off to one side, so the edge you read
  is a diagonal. Same primitive builds the mohawk's crest, the locs, the long
  curtains and the loose strands at a bun.
- **No shell dips inside the skull.** Offset a cap back further than (its
  radius − the head's) and its front cuts through the face; that's where the
  ragged notch over one eye came from.

Eight styles now — **none, buzz, short, mohawk, long, locs, bun, afro** — and
they read as eight different silhouettes from across the room, which is the
only test that matters. Beards were the same cone-off-the-chin problem and got
the same treatment: a jaw mass with an edge along the cheek, a moustache above
the mouth block, and a taper hanging off it for "long".

**The figure had no arms.** It was a torso, two legs and a head — a bowling
pin. It now has arms that hang (sleeved for a jacket, bare forearms for a tee,
bare for a dress), hands, shoes with soles, a neck, ears, and a waist band
that stops a dark top and dark trousers reading as one lump. The jacket lost
its black chest slab — a panel that size reads as a door and fought the chest
logo for the same space — and got lapels, a zip and a collar instead. Slim and
broad builds also stand a hair shorter and taller, so a room full of peers
stops looking like one person cloned.

Palettes grew: four more tops/bottoms, and hair in platinum, cyber-teal and
hot pink. A mohawk's shaved sides are drawn as **skin with stubble on it**, not
dark hair — a hair-coloured cap under a crest just puts the swim cap back on.

## 2026-08-14 — the arcade gets a bathroom

**A door in the south wall that isn't the lift.** The arcade's south wall had
one long empty run left on it, between the elevator out west and the bar to
the east. A 1.15 m doorway is cut into it now, lined with a real tiled reveal
and outlined in green neon with a RESTROOMS sign over it, the same language
the lift speaks. In a hall that dark, a lit doorway carries a long way.

Behind it is a proper mall washroom, built off a floor plan: **8.4 × 4.2 m**,
three bays. Stalls along the back of each — three west, three east, teal doors
hung ajar at varied angles so the row reads as depth instead of a flat wall.
The accessible stall fills the middle bay behind the entry vestibule, wider
and deeper, toilet pushed to one side for the transfer space, two grab bars.
Four basins under a long mirror along the entry wall of each. Ceiling at 2.7
against the hall's 4.3; the drop is what makes it read as somewhere else the
moment you step through.

**The two side bays are mirrors of each other**, which the plan they came from
isn't — it puts urinals on one side only. The trouble is that the sole
partition face those could mount on is the same face you walk through to get
into that bay, so the run stood square in the gap and the right-hand half of
the room was sealed off. There was no other stretch of partition to use. Two
identical bays is worth more than the plan's split, so the urinals came out
and the west bay's basin run is mirrored across the door.

**The entry is at −10.5 and the room is built around it.** That's the one
stretch of this wall that isn't behind something — a few metres west and the
door opens into the middle of the basketball court, which looks wrong from
the hall. Holding it there pushes the room's east end out behind the bar, so
two of the hall's fixtures had to change: the hoop lamp's throw came in (the
new ceiling is 1.27 m from it), and **the bar lamp came down** — from 2.15 to
1.80, with four short-throw bulbs instead of two long ones. A 0.8 m throw is
what fits in the 0.85 m between those bulbs and the tile behind the wall, and
from 2.15 a throw that short couldn't even reach the counter. Dropping the
lamp is what buys it, and a low lamp over a counter is what the fixture was
always modelled on. The bottles now carry their own colour as emissive, since
there's a lit strip behind every one of them — backlit glass, no light needed,
nothing to leak.

**Three things were intersecting that shouldn't have been**, all found by the
edge probe rather than by eye: the rear grab bar ran straight through the
accessible cistern; the back-bar cabinet's rear face sat exactly in the arcade
wall's plane; and every bottle's base sat exactly on its shelf's top face. The
last two had been there since the bar was built.

**The room found two lighting bugs that were always there, just harmless.**
The arcade's magenta neon sat 1.2 m off that south wall throwing 4.2 m, and
the bar's pendants threw 3.7 m from 0.85 m off it. Nothing was behind the
wall, so nothing noticed — until something was, and the new white tile came
out pink at one end and tan at the other, straight through solid brick.
`distance` is the only leash a point light has, and both had been tuned
against a neighbour that no longer existed. The magenta is pulled north and
reined in; the pendants are down to a 1.7 m pool, which is what a shaded
billiard-style lamp should have thrown all along — the old radius was a bare
bulb's. Both still do their job in the hall. The hoop lamp grazes the
bathroom's far corner at 3% and stays.

**Clean edges.** The doorway casing was built 30 cm deep to line a wall
thickness that was actually 3 cm, so it jutted into the hall and buried the
green neon bar inside itself — the strobing you could see from across the
arcade. The two wall planes are now genuinely 22 cm apart with the casing
fitted between them, the frame pieces butt instead of overlapping, and the
neon sits clear in front of all of it. Nothing in the doorway shares a plane
with anything else any more.

**And the room is lit like a room.** Downlights alone gave a bright floor
under black walls, which through the door read as a void with a lit sliver of
ceiling hanging in it. Two wall-washers now sit at the door pointing inward —
aimed away from the hall, so they're contained by geometry rather than by a
distance number — and the tile carries a faint emissive so the corners
nearest the door, which nothing can light without shining through the wall,
still read as tile instead of a hole.

## 2026-08-14 — the moon stops being two balls

**There was a black ball hanging over the city in daylight.** The moon was
drawn as a pale disc with a second, dark navy disc painted beside it to
carve the crescent — a trick that only disappears against a night sky. In
daylight the shadow stopped hiding and read as exactly what it was: a black
circle floating next to a white one, out over the rooftops.

The crescent is now CUT out of the disc rather than painted over, on a
scratch canvas so the erase can't take a bite out of the jet or the bat
signal already sitting on that layer. The real sky shows through at any
hour. A daytime moon is also faded to a pale ghost with no halo, which is
what one actually looks like.

Two more bugs fell out while it was open. The shadow offset was INVERTED —
it shrank as the moon filled, so a full moon put the shadow dead centre and
blacked the moon out completely, while a new moon shone brightest. And
`fraction` alone can't say which limb is lit, so waxing and waning crescents
were drawn identically; `getMoonIllumination` returns `phase` now and the
crescent points the right way.

## 2026-08-14 — METROWORLD on the hill, and a cat that respects the drums

**The sign on the ridge says METROWORLD now, in neon.** By day the tubes
are off — pale glass letters on a dark board, each with its own lean. At
night the sign is LIT: magenta, a wide painted halo under a near-white
tube core, deliberately belonging to neither of the grid's two currents.

**The cat stopped walking through the kick drum.** Two bugs, not one: the
cat had no collision at all (it lerps straight at its targets), and its
window-watching floor spot was SIX CENTIMETRES from the kick — its bed was
inside the instrument, so no collision system alone could have fixed it.
The spot moved out from between the e-kit and the desk, the world now
hands the cat a list of furniture rects (e-kit, desk, tele-and-amp
corner), and every step the cat takes axis-slides around them — the same
trick the player and the guide use. The one exception is load-bearing: a
rect containing the cat's own destination stays passable, because the
keybed and the chair are perches ON furniture, and a cat that can't reach
its perch just wedges at the edge. If it does wedge somewhere new, it
gives the walk up after a second and sits down to reconsider, which is
frankly what a real cat would do.

## 2026-08-14 — the city puts the grid on at night

**The city got a plan before it got the lights.** The buildings, the
painted streets and the traffic used to be three separate guesses — boxes
scattered at random angles, a tiling ground texture whose roads matched
nothing, lanes at offsets related to neither — and that disagreement is
what read as amateur. There's ONE street grid now (`CITY` in world.js):
avenues and streets on a proper pitch, axis-aligned buildings filling the
blocks between them in three habits (a full-block slab, a split pair with
an alley, a podium wearing a slimmer tower), heights climbing with
distance so the geometry stairs up toward the painted downtown. A
boulevard twice the width of everything else runs from under the window
dead straight at those towers — the vanishing point is the composition.
An elevated freeway threads the far street on stilts, faster traffic and
all. The ground texture stopped tiling and became one 2048px canvas
painted FROM the plan, so a road in the paint is a road between real
buildings, and every car lane is derived from a road in the same plan.

**After dark, Los Angeles goes tron.** Teal night palette, neon edge lines
on every near building, two-current windows (cyan majority, amber minority),
painted-bloom crowns on the downtown ring, and the street plan repainted as
a circuit board: avenues become lit traces (one axis amber, one cyan),
intersections become nodes, stub traces wander into the blocks. Cars drag
light trails up the road. Daytime is untouched — the window is still real
LA, with real weather and real planes landing in it, so nothing Trinity
says about it stops being true. The city only dresses up when the sun goes.

No postprocessing anywhere. Every glow is painted into the canvas textures
(wide soft pass under a thin hot core), the edges are one additive
LineSegments, the trails are one InstancedMesh whose gradient fades to
black — which under additive blending IS transparent, so it needs no
texture and no alpha.

**And the window got cheaper, not dearer.** The forty near buildings were
forty Meshes wearing six-group material arrays — ~240 draw calls for
geometry that never moves. They're baked into ONE mesh now (walls + roofs,
two calls), undersides dropped from the bake entirely. And the star twinkle
used to repaint mountains, haze, city and ground every 900 ms all night —
four big canvases redone for a change only the sky contains; the sky keeps
its own clock now. Same spawn view: 660 draw calls before, 483 after,
night included.

`world.skyPreview(altDeg)` is new: paints the outside for any sun altitude
so the smoke harness can photograph day and night without waiting for
either. It replaces the sky cache rather than painting once, because the
beacon blink redraws from that cache twice a second and stomped the first
version before the screenshot fired.

## 2026-08-13 — she glows on her own syllables

**The card is gone from the normal path.** Once she had a real recorded
voice, printing the same words beside her head was reading a subtitle to
someone who can already hear it, and it ate the room you're trying to look
at. It survives only for the case it was actually for: a device with no
rendered clips AND no browser synth, where she'd otherwise mime at you in
silence. Checked live, so nothing is stranded.

**She reacts to the sound instead of to a flag.** Playing an mp3 means the
amplitude can be MEASURED rather than guessed: the clip runs through the
room's own audio graph by way of an analyser, and the level off that drives
her mouth, her glow and her name. She lands on stressed words. A flat
"brighter while talking" reads as a light switch; riding the envelope reads
as a voice. The browser synth gives nothing to measure and reports -1, and
that path keeps the old oscillator, so the fallback still looks alive.

**Smaller ears.** They were doing too much.

## 2026-08-13 — a real voice

**Trinity stopped synthesising and started playing recordings.** Her script
is fixed, so there was never a reason to generate it live: `tools/voice/`
renders every line to mp3 once, and the room plays files. That buys one
voice for everybody instead of whatever the visitor's device happens to own
(this mac's best was Samantha, from 2010), no key in the client, no
per-visit cost, and nothing to go wrong at runtime. The browser synth is
still there underneath and takes over for anything not in the manifest, so
a half-rendered set still works.

Everything she says moved to `assets/js/lines.js`, because the renderer and
the room both have to read the same list — if those drifted, the room would
ask for audio that was never made.

A clip is named for a hash of its own text, so editing one line orphans one
file and mints one new name. Re-running only pays for what changed, and the
tool lists the orphans rather than guessing.

**The card and the voice are allowed to disagree, exactly once.** The
introduction greets you by name and a pre-rendered take can't know it, so
you're greeted in writing and not out loud. Splicing a synthesised name
into a real recording sounds precisely as bad as it reads.

ElevenLabs returns 44.1kHz stereo, which is a music format for something
that is one woman talking: 3.4 MB for the set. Mono at 24kHz/48kbps is
indistinguishable for speech and lands at 1.3 MB. That transcode lives in
the tool, not in a command someone has to remember.

## 2026-08-13 — she's a bat

**Trinity isn't shaped like a person any more.** She was the same glow-blob
a visitor is, which made her read as another guest rather than as something
the room provided. She's a small hovering bat now: big ears, wings that beat
(faster while she's talking), and the 8-bit face on a dark screen.

Three shapes were built and compared in the room's own light — a floating
head trailing a wisp, a turning solid with shards in orbit, and the bat —
because that comparison can't be done on paper. The losers stay buildable
behind `?form=person|head|shard`.

**The lighting taught us the same lesson twice.** Additive glow cannot hold
a SHAPE against a sunlit wall: the face vanished into the core (bright on
bright), and the first pair of ears simply weren't there. Anything that has
to read as a silhouette is now a DARK plate on normal blending — the one
thing in this room allowed to subtract — with the glow inside it. That's why
she has a visor rather than a face, and why her ears are flat rounded
triangles with a lit inner ear rather than cones.

**The halo went in the bin.** It sliced straight through the new ears, and
the ears already say she isn't a visitor, which was the only job it had.

## 2026-08-12 — somebody to ask

**There's a guide in the bedroom now, and her name is Trinity.** The room hides
almost everything it can do — a fill on the e-kit that opens the studio, a
computer that boots, a window you can shoot planes through — and none of it
announces itself. She stands a couple of metres in front of where you land,
facing you, and tells you one thing at a time when you click her. She opens
by saying what the room IS: that it's alive, that it remembers, that a note
left on the wall outlasts you. Then she gets out of the way. She calls
you by the name you typed on the way in.

She's the bartender's pattern with a different temperament: glow body, 8-bit
face, blink and mouth-flap, a halo so she reads as something the room
provided rather than someone who wandered in. Her voice is `say.js` — the
browser's own synth, free, no key, no network — behind a single door, so
swapping in real audio later is one function body. Every line she speaks also
toasts, so she works with the sound off and in a headset, where `toast()`
mirrors to the wrist HUD by itself. Initialisms get a respelling
table on the way to the synth — LAX reads as "lacks" otherwise, and OS as
"oss" — while the subtitle keeps what was written.

**She follows you.** Past two metres she gives up her post and comes after
you, and where she stops becomes the new post. Getting into the arcade took
an actual fix: the opening is 1.5 m of a 4.6 m wall, so a body walking
straight at you from the far side just meets brick — she wedged there for a
second and a half before her stuck-timer bailed her out, which read as a bug.
`world.arcadeDoor` is new, and she steers for the threshold first, aiming
slightly past it so she doesn't stall in the doorway recomputing. She walks
it now, both ways. The blink survives only for what walking can't solve —
wedged behind furniture, or you took the lift and she's forty metres off —
and she flares half a second on arrival so it reads as arriving, not as a
jump cut.

**She speaks in clauses, not sentences.** The Web Speech API has no SSML
and most engines barely honour punctuation, so a whole line handed over at
once comes out as one breathless run. Every line is now cut at its
punctuation and each clause spoken as its own utterance, with real silence
between them: comma 210ms, full stop 420, question 450. Rate settled at
0.92, after 1.02 gabbled and 0.84 dragged. Because rate and pitch are per-utterance, a sentence ending settles
and a question lifts. And because we know when a clause ends rather than
only when a line does, her mouth shuts in the gaps, which is the part that
actually reads as breathing.

**Her words float in the room** on a card beside her head, parented to her
group so it faces you without any billboard maths — and so it exists in VR,
where a DOM toast is invisible.

**Her words stopped being printed twice.** They were on the card AND along
the bottom of the screen; the bottom one is gone. Nothing she says toasts
now. On a portrait phone the card is off too, so there she is voice only,
which is the trade a small screen buys.

**A portrait phone gets less furniture.** Cat readout to the top-left, the
LAX strip to the top-right and compact (the aircraft type code drops, it's
the widest field and the least load-bearing).

**She only talks about the room she's standing in.** Two pools, picked by
`inArcade()`, drawn from a shuffle bag so a fresh bag never opens with the
line you just heard. Bedroom: the cat, the tele, the pedals, the
mixer, the LA radio, the lava lamp (and that it's the room's, not yours), the
blinds, the curtains, the dimmer, METRO OS, the notes wall, the drum-pad
numerals, the real LAX traffic on the flight strip, and the jets you can
shoot through the glass. Arcade: the four hand-written cabinets, the marquee,
the barkeep, the pool tables, the hoop's fire, the mirror, the lift.

Every line was checked against the code rather than against a summary, after
the first draft confidently sent people to the arcade through the door with
the red neon — which is MIX & MASTER, and leaves the site entirely.

## 2026-08-12 — the furniture becomes furniture

**You can't walk through the pool tables or the bar any more.** The
floorplan was a union of rects you're allowed to stand in, with no way to
say "not here" — so slate and a bar counter were suggestions. There's a
NO_WALK list now, pushed by whatever builds the piece (so a table that
moves takes its collision with it), and subtracted from the walkable
floor. Both tables are solid to the rail, and the bar is solid from the
counter's face back to the wall — you lean on it, the bartender keeps
their side. Walking on foot and in VR both got an escape hatch first: if
the spot you're standing in is illegal, every axis fails and you'd be
welded in place, so anything goes until you're back on legal floor.

**Real props in the smoking corner.** The bong, the ashtray and the joint
were procedural stand-ins; they're scanned models now, swapped in over
the stand-ins the same way the cabinets are — async, size-matched, and if
one never arrives the stand-in stays. A cabinet is sized by its height,
but an ashtray isn't (it's wide and flat) and a joint isn't (it's long
and thin), so the axis you match on is part of the ask. The stand-in
leaves the raycast list when it leaves the scene, or you'd be tapping a
ghost you can't see.

The downlights over those two tables dropped from 1.95 m to 1.5 m. The
scanned props load after the toon pass so they keep their PBR materials,
and a metre and a half of falloff left them essentially black. The throw
is unchanged, so it still can't reach past the bedroom wall — the light
just moved closer to what it's for.

**METRO came off the basketball court.** It was the only thing on that
floor a real court wouldn't have.

## 2026-08-11 — five in a row and the rock catches

**NBA Jam's rule, kept exactly.** Five makes in a row on the arcade court
and you're on fire — and from there every bucket feeds it, so the tenth
in a row looks nothing like the fifth. The ring runs white-hot and
flickers, the lamp over it turns orange and throbs, there's a scorch of
light on the floor underneath, the ball glows in your hands and trails
embers through the air, and the streak board catches flames along its
bottom edge. Each make throws a bigger burst out of the net than the one
before it. One miss and the whole thing goes out at once, which is the
only way a fire streak should ever end.

The embers are one Points cloud with per-vertex colour, born hot orange
and cooling to dark red as they rise, so a flat sprite reads as flame.
They die under the ceiling instead of sailing through it, and nothing
spawns within 1.15 m of your eye — a sprite that close fills the whole
screen, so the rock in your hands says it's burning by glowing instead.
60 fps standing in the fire.

Two traps found on the way, both now written into CLAUDE.md: the toon
pass REPLACES `o.material`, so a material reference held from build time
is a dead object (the rim now reads `mesh.material` each frame); and a
particle pool parking its spare slots at `-999` gets bucketed into the
studio's cull group by bounding-box centre and never renders again.

**The DEFENDER leaderboard is wiped.** All four boards start empty, so
the marquee reads BE THE FIRST on every machine.

## 2026-08-11 — the little court gets its lines right

**The floor was drawn wrong.** The key, the free-throw circle and the
3-point arc were each placed as a fraction of the texture, which put the
arc straight through the free-throw circle — a thing that cannot happen
on a real floor. They're laid out in METRES now, all off one scale
factor, in the proportions a real half court uses: the arc 6.75 m from
the ring, the free-throw line 4.225 m past it, a 1.80 m circle, a 4.90 m
lane, corner lines 0.90 m in from the sideline. 6.75 m doesn't fit in a
4.8×3.9 m room, so everything shrinks together — and lands clear of
everything else, because on a real court it does. The circle is dashed
where it crosses the lane, there's a restricted-area arc under the ring,
and the canvas is sized to the court's own aspect so a circle drawn on it
is a circle on the floor and not an ellipse.

**The red square was around the rim.** On a real backboard the square's
lower edge is level with the ring and the box stands ABOVE it — that's
what you bank off. It was drawn as a box around the ring instead. Now
it's placed from the rim height in world metres (measured: bottom edge
2.90 m, rim 2.90 m), so the geometry can't drift if the board ever moves.

**The shot is THE GYM's shot now.** Two rooms in one world shouldn't ask
your hands to learn two different things, so the arcade hoop got the
whole system: auto-aim at the ring, the camera easing onto the backboard
while you wind up, the arc solved for wherever you're standing so a
makeable shot always exists, a power bar that PING-PONGS 0↔1 instead of
filling once, and the active-reload marker with a green snap band —
release inside it and the power locks to perfect for a guaranteed swish.
Verified from four spots on the floor: releasing on the marker went in
every time, and a deliberately late release missed.

**A streak board on the wall under the rim.** How many you've hit without
missing, and whose run it is. It wakes on the make, flashes, and heats up
as the run goes — white, then HEATING UP at 3, ON FIRE at 5,
UNCONSCIOUS at 7 — with a pip per make, the record in the corner, and a
wash of that colour bleeding onto the wall behind it. A miss puts
STREAK OVER on it and sends it back to sleep. It goes over presence, so
someone else on the court watches your number climb with their own name
nowhere near it.

## 2026-08-11 — the arcade puts names on the wall

**The high scores moved to the marquee.** They used to be a small dark
panel on the north wall, listing DEFENDER and nothing else — the one
game that was actually wired to report. The neon "METRO'S ARCADE" sign
is gone and this hangs where it was, high on the back wall above the
row: a real marquee with bulbs chasing round the frame, a scanned CRT
face, and the top five for one machine at a time. It cycles DEFENDER →
PAC-MAN → TRON → PONG every six seconds; the game's name slides out and
the next one slides in, the rows clatter down one after another like a
departure board, the frame and the wash of light on the wall behind it
turn that machine's colour, and the leader's row catches a slow gold
sweep. A machine nobody's played yet blinks BE THE FIRST.

**All four cabinets report now.** `saveHi` had `gameId === "defender"`
hard-coded, so PAC-MAN, TRON and PONG kept a high score in the page and
threw it away on reload. They all submit, and the `scores` table learned
the name `pac` (it still only allowed `doom`, from the cabinet that used
to stand there). Put a score up and the board flashes white as your row
lands.

It repaints a megapixel, so it only does that while someone is standing
in the arcade, at 30 Hz. The room still holds 60 fps in front of it.

## 2026-08-11 — the city gets on with its life

**Outside is a place now, and it has no edges.** The view through the
bedroom window used to be one painting on one plane — walk to the side
of the glass, look along the wall, and you found where Los Angeles
stopped. The horizon is CYLINDERS centred on the room now (sky at
112 m, mountains at 103, a drifting haze band at 96, the painted city
at 88), and a cylinder has no left edge and no right edge. There is
nowhere to stand and no angle to look where the world runs out.

In front of the rings there's real geometry: a street three storeys
down lit with sodium pools, forty buildings from 34 to 82 m out with
lit windows, and traffic — proper little cars with bodywork, a dark
greenhouse, four tyres, white headlights and red tail lights — running
ten avenues. The HOLLYWOOD sign sits up on the slope, each board
leaning its own way.

**Every room stops leaking into every other one.** Lights were already
culled per room; geometry is too now, so Desi's sea and the venue's
shell can't drift into the corner of the bedroom window.

**PAC-MAN plays like the arcade.** The character has a real position
instead of "tile + progress", so it CUTS CORNERS — slides diagonally
onto the new lane the moment you ask, instead of snapping back to a
tile centre or sailing past and turning late. And the middle row is
finally a tunnel: it was open on the west edge and walled on the east,
so the wrap could never happen.

**Neon in the arcade air.** Motes and embers drifting through the dark
hall, coloured from the room's own palette.

## 2026-08-09 / 08-10 — the headset, and real machines

**THE CREW becomes a place to fly.** No more locker rooms, launch
tubes, catapults or ready kiosks — the lift drops you straight into
the hall, floating, team assigned quietly. The hall keeps its goal
domes, tunnels, islands and disc.

**VR flight, with Echo VR's own bindings.** GRIP grabs anything within
reach — move your hand to drag yourself, release to fling. A/X fire
that wrist's thruster along where the hand points. Left stick click
boosts, right stick click brakes. The disc lives in your grip and the
throw reads the PEAK of your swing, so a lob leaves a lob and a sling
leaves a sling. Flight runs the real game's numbers (5 m/s
self-propelled, 4.7 holding the disc), with team-assisted regrabs
uncapped the way Echo has it.

**The arcade cabinets are real machines** — scanned TRON, PAC-MAN,
PONG and DEFENDER, and they play IN VR: the game floats on a panel in
the room and the controllers become the cabinet. Push-to-talk moved to
B and Y.

**The room got its frame rate back.** One visible transmissive
material was making three.js render the entire scene twice per frame.
Models went on a diet too — 13.4 MB of raw scans down to 1.26 MB.

**Real avatars.** Drop a .glb on the mirror (or paste a link) and it's
you, for everyone. The model is parsed before it's worn, its facing is
worked out from the skeleton, and a head baked at an angle gets
straightened so your gaze lands where you're actually looking.

**Standing still no longer makes you invisible.** Idle poses were
deduplicated forever, so anyone who wasn't moving couldn't be seen by
anyone who arrived later.

## 2026-08-06 / 08-08 — THE STUDIO comes home, and Mutable moves in

**The sequencer room joins the world.** It used to be its own web
page; now it's a room you reach by playing the secret fill on the
e-kit (or via `/studio`). Everyone in it shares one clock and one set
of patterns.

**Mutable Instruments, for real.** Émilie Gillet's own DSP (MIT),
compiled to WebAssembly and run on the audio thread: PLAITS is the
synth voice — all 24 engines, drawn as the hardware panel — and CLOUDS
sits across the whole master bus. Knobs are grabbed and turned like
hardware; the camera holds still while you do it.

**The drum machine grows hands.** Sixteen voices, an MPC overlay with
real pads, Web MIDI so a controller plays it, per-pad samplers with
trim/pitch/gain, 77 real dumbek one-shots, per-machine loop lengths
(polymeter), and patterns that switch on the downbeat. The room
remembers the last session anyone left.

**VR, phase one.** The whole bedroom in a headset: every physical
control, the lift, and a wrist HUD instead of floating toasts.

**The gallery dreams.** Fifteen shader pieces on the acoustic slabs, a
cellular-automaton throw rug, METRO OS becomes a terminal, and the
door sign runs a live shader masked to hand-drawn letters.

## 2026-06-29 / 07-05 — side doors

- `/wip` — the bedroom rebuilt in Babylon.js, a playable snapshot of a
  paused experiment (the live site stays on three.js)
- `/bfam` — a landing page for BFAM — Disoriented
- the bedroom door opens onto the mix & master site

## 2026-06-12 / 06-19 — the venue, the gym, and who you are

**THE GYM** — a full-court cyberpunk basketball room behind the JOIN
sign: real jump, stamina dash, one shared ball, auto-aimed shooting
where the skill is a power meter with an active-reload marker, a
warm-up before tip-off, and twin-thumbstick controls on mobile.

**THE VENUE grows a big screen** — a real watch-party wall: share a
tab or a stream and everyone sees it in sync, over WebRTC with an SFU
and TURN credentials minted by an edge function.

**You get a face.** An outfit picker with build, hair, fit and skin
tone, seen by everyone; 8-bit faces that glow and flap to your live
mic; a mirror in the arcade to check yourself.

**The cat gets a life** — belly rubs, a real voice, and it fetches the
mouse if you throw it. Plus a second pool table, per-room light
culling so phones stop seeing through walls, and PostHog analytics
(off entirely without a key).

## 2026-06-11 — the arena becomes ECHO ARENA

**The full layout, from the real top-down.** The arena is twice the
size and shaped like the game it loves: a long hall of orange and
blue zones around MID, goal domes at each end with backboards and
faint 3-point bubbles, floating island cubes to bank off, mid-wing
tunnels in the side walls, and beyond each dome — three numbered
launch tubes feeding back to a team locker room. You pick ORANGE or
BLUE on the way in, spawn in your locker, and fly the tubes out to
practice. Ready up at your kiosk and ten seconds later the disc goes
live at MID. Grab the yellow catapult handles in a tube and PUNCH
the open space in front of you to launch. Grab a teammate with E and
pull straight through them — the slingshot. Score from outside the
bubble and it pays three. Players and disc both fly the same union
of volumes, so everything banks off everything.

**The blinds work now.** Click them and they gather to the left so
the city shows clean. Shared, like the curtains — everyone sees them
move.

## 2026-06-11 — the room learns some new tricks

**THE CREW learns the real rules.** Grab any wall with E and fling
yourself off it — pure momentum, the way Echo wants it. Every click
in the arena is a swing now: land one on a head in reach and they're
stunned for 2.5 seconds, thrusters dead, disc tumbling loose. Hold F
for a shield; a blocked punch rings off it and the stun bounces back.
Each goal grew a three-point line 18 m out in its own color — release
from behind it for 3, inside for 2. Roles stay emergent: the goalie
is whoever loves their goal enough to body-block for it.

**skincrawler.** A fourth song for the piano — the Crawling request,
done the legal way: an original piece in its mood, the keybed's one
true half step itching over a falling A-minor progression.

**Voices in the room.** Walkie-talkie voice over the presence
channel — on a phone, hold the mic button to talk or tap it to leave
it open; on a keyboard, hold V. In the arena every voice arrives
over an intercom: tight bandpass, a hair of grit, a long metal-room
tail. Never loud.

**The room grows things for regulars.** Time spent here, pets the
cat enjoyed, piano notes, arcade games, portal trips — they add up,
quietly, and the room furnishes itself around you: a snake plant,
a yarn ball, a gold record, a spinning disco ball, a tiny trophy.
What you earn stays.

**The arcade is a place you can hear now.** Cabinet fans, transformer
hum, attract-mode chiptune taking turns across the stereo field, the
occasional coin. Full inside, leaking through the closet doorway,
muffled when the doors close, gone on the boat.

**A lava lamp on the rack, and it works.** Five wax blobs on their
own slow clocks. Click it to switch it off. Why would you, though.

**Chat you can actually read.** Bigger, wider, and it floats above
the game overlays — you can be deep in a DOOM run or drifting in the
arena and still see who said what. Empty box exits on esc, enter, or
a click anywhere else.

**METRO OS.** The desk computer became the front door: rooms
(THE DESI still wants the word; ECHO just opens), messages to metro,
and a music player where the piano plays itself — three original
pieces in that early-2000s rock-ballad mood, mixed at 4%, background
not concert. The bathroom door is locked scenery now and politely
points at the desk.

**The Echo poster stops asking for a password.** Step through.

**The corner slab steps aside.** The acoustic panel by desi's door
was sitting on top of three real notes from real visitors. It moved
to the bare pier between the doors; the notes breathe again.

**Arcade doorway cleaned up.** The corridor shell used to poke 15 cm
into the bedroom like a bunker mouth, and its five pieces shared end
planes that z-fought in moiré blobs. Slim trim now, every face
staggered, nothing flickers. Also: CTRL descends in zero-g.

**Sometimes, godzilla.** Every once in a long while, something tall
crosses the skyline behind downtown, stops, charges blue along its
back, and torches a city block. The towers keep their dignity in
front of it. You'll hear it through the glass twice.

## 2026-06-11 — earlier that day

- THE DESI overhaul: real window holes in the hull, a layered living
  sea, true sound isolation between rooms
- THE CREW arrives: a zero-g Echo-style arena behind the poster,
  networked disc and goals
- Sweden aboard THE DESI — real Gotland sun, moon and weather
- cel shading across the whole world; real 7 cm acoustic slabs
- dark means dark: light layers, sealed corridor, persistent lights
- walls-only notes, unbreakable horizon, bloom, boat dust
- CLAUDE.md so future sessions don't relearn the hard lessons

## 2026-06-10 — the pivot

whoisthemetro.com stopped being a music site and became THE METRO:
a living 3D room that remembers. The bedroom home studio (the real
one — D-Box, Apollo, Kali monitors, the chair pushed aside), notes
that visitors pin to the walls and that stay, a cat with a real
metabolism, real LA weather and LAX flyovers out the window, a
C-major keybed anyone can play, METRO'S ARCADE behind the closet
with real DOOM, and Supabase underneath so none of it forgets.

## before

The old music site lived here from 2025-08 to 2026-05. It's archived
on the `archive/music-studio` branch, heavy media and all.
