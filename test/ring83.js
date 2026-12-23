const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.64'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 25, dur: 300, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  await p.evaluate(() => { const G = __dbg.G; for (let i = 0; i < 4000 && !(G.ring && !G.ring.brk); i++) { G.food = 99; const id = G.order[0], h = G.pl[id]; h.hp = h.mx || 9999; __dbg.stepBattle(0.05); if (h.offer) h.offer = null; } });
  await p.waitForTimeout(600);
  const dbg = await p.evaluate(() => ({ r: !!__dbg.G.ring, brk: __dbg.G.ring && __dbg.G.ring.brk, rg: __dbg.V.rgOn, ph: __dbg.V.ph, du: !!__dbg.V.du, pa: __dbg.G.paused })); console.log(JSON.stringify(dbg)); const on = await p.evaluate(() => { const t = document.getElementById('duTag'); return t.style.display + '|' + t.textContent; });
  await p.evaluate(() => { const G = __dbg.G; G.en = G.en.filter((e) => e.t !== 'shld'); for (let i = 0; i < 5; i++) __dbg.stepBattle(0.05); });
  await p.waitForTimeout(600);
  const off = await p.evaluate(() => document.getElementById('duTag').style.display);
  console.log('ON', on, '| OFF', off, 'ERR', JSON.stringify(errs)); await b.close();
})();
