const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [], o = {};
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.57'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  // 1) 대체 화면(그림 파일 없음) + 타자기 + 넘기기
  await p.evaluate(() => __dbg.playEnding(0)); await p.waitForTimeout(1500);
  o.fallbackHeroes = await p.evaluate(() => document.querySelectorAll('#enHeroes img').length); o.typed = await p.evaluate(() => document.getElementById('enTx').textContent.length);
  await p.screenshot({ path: '/tmp/end_fb.png' });
  await p.mouse.click(480, 270); o.afterTapFull = await p.evaluate(() => document.getElementById('enTx').textContent.length > 20);
  for (let i = 0; i < 3; i++) { await p.mouse.click(480, 270); await p.mouse.click(480, 270); }
  o.cutIdx = await p.evaluate(() => document.querySelectorAll('#enDots i.on').length);
  // 마지막 컷 후 닫힘 → 로비로 + 기록
  for (let i = 0; i < 6; i++) { await p.mouse.click(480, 270); await p.waitForTimeout(60); }
  o.screenAfter = await p.evaluate(() => document.getElementById('stage').dataset.scr); o.seen = await p.evaluate(() => __dbg.enSeen());
  // 2) 건너뛰기
  await p.evaluate(() => __dbg.playEnding('all')); await p.waitForTimeout(300); await p.click('#enSkip'); o.skip = await p.evaluate(() => [document.getElementById('stage').dataset.scr, __dbg.enSeen().all]);
  // 3) 실제 흐름: 솔로, 챕터 마지막 판(9) 승리 → 챕터 엔딩 자동
  await p.evaluate(() => localStorage.removeItem('jd_en'));
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  o.flow = await p.evaluate(async () => { const D = __dbg; D.hostCtl('start', { start: 9, dur: 300, diff: 'easy', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle'; D.endRound(true); return 1; });
  await p.waitForTimeout(2500);
  o.flowScr = await p.evaluate(() => [document.getElementById('stage').dataset.scr, __dbg.G.ph, __dbg.G.res && __dbg.G.res.ce, __dbg.G.res && __dbg.G.res.win]);
  o.flowSeen = await p.evaluate(() => __dbg.enSeen()); await p.screenshot({ path: '/tmp/end_flow.png' });
  console.log(JSON.stringify(o), 'ERR', JSON.stringify(errs)); await b.close();
})();
