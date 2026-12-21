const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.63'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 25, dur: 300, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const D = __dbg, G = D.G; addPlayer('f2', '친구', 'militia'); const a = G.pl[G.order[0]], f = G.pl.f2; const jumps = []; let pa = a.x, pf = f.x, ringSeen = 0;
    for (let s = 0; s < 6000; s++) { G.food = 99; for (const h of [a, f]) { h.hp = 9999; h.mx = 9999; if (h.offer) h.offer = null; } if (G.ev) G.ev = null;
      a.mvx = 1; f.mvx = 0; const sf = G.sf; D.stepBattle(0.05); if (G.ph !== 'battle') break; if (G.ring && !G.ring.brk) ringSeen++;
      if (G.sf === sf) { for (const [h, pv, n] of [[a, pa, 'lead'], [f, pf, 'lag']]) if (Math.abs(h.x - pv) > 60 && jumps.length < 6 && !(n === 'lag' && G.fx.some && false)) jumps.push({ n, t: +G.t.toFixed(1), d: Math.round(h.x - pv), ring: !!G.ring }); }
      pa = a.x; pf = f.x; if (ringSeen > 100) break; }
    return { t: +G.t.toFixed(1), ringSeen, jumps, ax: Math.round(a.x), fx: Math.round(f.x) };
  });
  console.log(JSON.stringify(r), 'ERR', JSON.stringify(errs)); await b.close();
})();
