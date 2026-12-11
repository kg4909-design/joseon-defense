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
  await p.evaluate(() => { const G = __dbg.G; addPlayer('bot1', '🤖봇1', 'archer'); G.pl.bot1.bot = true; G.order.push('bot1'); G.pl.bot1.x = G.pl[G.order[0]].x + 60; G.pl.bot1.y = G.pl[G.order[0]].y; });
  await p.evaluate(() => { spawnBoss(1, 0.9); }); await p.waitForTimeout(500);
  await p.evaluate(() => { const G = __dbg.G; G.pl[G.order[0]].hp = 0; });
  await p.waitForTimeout(500);
  const t = await p.evaluate(() => { const e = document.getElementById('duTag'); return { disp: e.style.display, tx: e.textContent, du: __dbg.G.du && __dbg.G.du.ph }; }); console.log('쓰러짐(친구 생존)', JSON.stringify(t));
  await p.screenshot({ path: '/tmp/duTag2.png' });
  console.log('BOX', JSON.stringify(await p.evaluate(() => { const e = document.getElementById('duTag'), r = e.getBoundingClientRect(), n = document.getElementById('notes').getBoundingClientRect(), cs = getComputedStyle(e); return { tag: [r.x, r.y, r.width, r.height].map(Math.round), notes: [n.x, n.y, n.width, n.height].map(Math.round), vis: cs.visibility, op: cs.opacity, z: cs.zIndex, pe: cs.position }; }))); await b.close();
})();
