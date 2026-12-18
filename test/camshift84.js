const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.62'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 25, dur: 300, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  // 적 몰려오기(spFast) 켠 상태에서 20초 달리며 화면상 영웅 위치를 관찰
  let worst = 0, n = 0;
  for (let k = 0; k < 140; k++) {
    const r = await p.evaluate(() => { const G = __dbg.G, id = G.order[0], h = G.pl[id]; G.food = 99; h.hp = h.mx || 9999; if (h.offer) h.offer = null; if (G.ev) G.ev = null; if (G.t > 3) G.spFast = G.t + 12; h.mvx = 1; for (let i = 0; i < 4; i++) __dbg.stepBattle(0.05); return { hx: h.x, ph: G.ph }; });
    await p.waitForTimeout(60);
    const sx = await p.evaluate(() => { const V = __dbg.V, me = V.pl.find((q) => q.id === Net.id); return me ? me.x - cam.x : null; });
    if (sx !== null) { n++; if (sx < -50 || sx > 1100) worst++; }
    if (r.ph !== 'battle') break;
  }
  const sh = await p.evaluate(() => ({ esh: __dbg.V.esh, sf: __dbg.V.sf }));
  console.log('samples', n, 'offscreen', worst, JSON.stringify(sh), 'ERR', JSON.stringify(errs)); await b.close();
})();
