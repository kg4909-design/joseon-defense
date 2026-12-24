const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, hasTouch: true }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.65'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 25, dur: 300, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const G = __dbg.G; addPlayer('f2', '친구', 'militia'); G.pl[G.order[0]].qturn = 9; for (let i = 0; i < 400 && !G.pl.f2.qz; i++) { G.food = 99; gainXp(300); __dbg.stepBattle(0.05); } if (G.qzr === G.order[0]) { /* 내가 푸는 차례면 서로 바꿔 */ } });
  await p.waitForTimeout(500);
  const who = await p.evaluate(() => ({ qzr: __dbg.G.qzr, me: __dbg.G.order[0], mineQ: __dbg.G.qzr === __dbg.G.order[0] }));
  const btn = await p.$('#cards .qzo button'); let msg = null;
  if (btn) { const bb = await btn.boundingBox(); await p.touchscreen.tap(bb.x + 10, bb.y + 10); await p.waitForTimeout(400); msg = await p.evaluate(() => (document.getElementById('toast') || {}).textContent); }
  console.log(JSON.stringify(who), 'toast:', msg, 'ERR', JSON.stringify(errs)); await b.close();
})();
