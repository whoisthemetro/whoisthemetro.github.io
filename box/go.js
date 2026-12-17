// whoisthemetro.github.io/box/* -> Mettybox on Metro's Mac, wherever it is reachable right now.
// The Mac's backup tunnel gets a new address each time it starts and writes it to where.json
// (Mettybox repo: scripts/quicktunnel.sh). /box/submit -> <address>/submit, and so on.
(async () => {
  const rest = location.pathname.replace(/^\/box\/?/, '/') + location.search + location.hash;
  const say = t => { const m = document.getElementById('msg'); if (m) m.textContent = t; };
  try {
    const r = await fetch('/box/where.json?t=' + Date.now(), { cache: 'no-store' });
    const { url } = await r.json();
    if (!/^https:\/\//.test(url)) throw 0;
    location.replace(url.replace(/\/$/, '') + rest);
  } catch {
    say('Mettybox is offline right now. Try again in a minute.');
  }
})();
