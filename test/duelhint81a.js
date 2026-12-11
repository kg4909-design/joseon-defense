const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.59'); localStorage.setItem('jd_hid', '1'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); });
  await p.waitForTimeout(1200);
  const tag = () => p.evaluate(() => { const e = document.getElementById('duTag'); return e.style.display === 'none' ? null : e.textContent; });
  console.log('평상시', await tag());
  await p.evaluate(() => { gainXp(999); }); await p.waitForTimeout(300); console.log('퀴즈만(보스 없음)', await tag());
  await p.evaluate(() => { spawnBoss(1, 0.9); }); await p.waitForTimeout(600); console.log('퀴즈+대결 준비', await tag());
  await p.screenshot({ path: '/tmp/duTag1.png' });
  // 퀴즈 정답 처리 후
  await p.evaluate(() => { const G = __dbg.G; const h = G.pl[G.order[0]]; if (h.qz) __dbg.hostMsg(h.id, { k: 'qa', i: h.qz.a }); });
  await p.waitForTimeout(400); await p.evaluate(() => { const G = __dbg.G; const h = G.pl[G.order[0]]; if (h.offer && h.offer.length) __dbg.hostMsg(h.id, { k: 'card', i: 0 }); });
  await p.waitForTimeout(500); console.log('퀴즈 푼 뒤', await tag(), await p.evaluate(() => { const h = __dbg.G.pl[__dbg.G.order[0]]; return { offer: !!h.offer, du: __dbg.G.du && __dbg.G.du.ph }; }));
  console.log('ERR', JSON.stringify(errs)); await b.close();
})();
