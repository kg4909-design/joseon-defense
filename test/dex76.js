const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.54'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.evaluate(() => localStorage.setItem('jd_dex', JSON.stringify({ s: {}, h: {}, b: {}, c: { bow: 1, armor: 1 }, e: { grunt: 1 } })));
  await p.click('#btnDex'); await p.click('#bookTabs button[data-t="card"]'); await p.waitForTimeout(200);
  const a = await p.evaluate(() => [...document.querySelectorAll('#bookBody .bk-c')].map((x) => x.classList.contains('lk')));
  console.log('card total', a.length, 'open', a.filter((x) => !x).length);
  await p.screenshot({ path: '/tmp/dex_card.png' });
  await p.click('#bookTabs button[data-t="foe"]'); await p.waitForTimeout(200);
  const f = await p.evaluate(() => [...document.querySelectorAll('#bookBody .bk-c')].map((x) => x.classList.contains('lk')));
  console.log('foe total', f.length, 'open', f.filter((x) => !x).length);
  await p.screenshot({ path: '/tmp/dex_foe.png' });
  // 실전 기록: 솔로 시작 후 카드/적 기록 확인
  // 실전 기록: 전투 중 카드 보유·적 출현 → 도감 저장
  await p.evaluate(() => localStorage.removeItem('jd_dex')); await p.click('#bookBack'); await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  const r = await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle'; const me = G.pl[G.order[0]]; D.applyCard(me, 'cannon'); D.applyCard(me, 'armor'); D.spawn('cav', 1, [me.x + 120, me.y]); return 1; });
  await p.waitForTimeout(2500);
  console.log('saved', await p.evaluate(() => localStorage.getItem('jd_dex')));
  console.log('errors', JSON.stringify(errs)); await b.close();
})();
