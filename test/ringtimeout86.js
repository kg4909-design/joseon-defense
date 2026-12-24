const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.65'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 25, dur: 300, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const D = __dbg, G = D.G, id = G.order[0], h = G.pl[id]; let on0 = null, end = null;
    for (let s = 0; s < 3000; s++) { G.food = 99; h.hp = h.mx = 99999; if (h.offer) { h.qrd = 0; if (h.qz && h.qs === 0) D.hostMsg(id, { k: 'qa', i: h.qz.a }); else D.hostMsg(id, { k: 'card', i: 0 }); }
      if (G.ring && !G.ring.brk) for (const e of G.en) if (e.t === 'shld') { e.hp = e.mx = 1e9; }
      D.stepBattle(0.05); if (G.ring && on0 === null) on0 = G.t; if (on0 !== null && !G.ring) { end = G.t; break; } }
    return { on0: +on0.toFixed(1), end: end && +end.toFixed(1), dur: end && +(end - on0).toFixed(1) }; });
  console.log(JSON.stringify(r), 'ERR', JSON.stringify(errs)); await b.close();
})();
