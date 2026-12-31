const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.67'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(async () => { const D = __dbg, G = D.G, me = G.pl[G.order[0]]; addPlayer('f2', '친구', 'militia'); me.qturn = 9; for (let i = 0; i < 600 && !G.pl.f2.qz; i++) { G.food = 99; gainXp(300); D.stepBattle(0.05); }
    const watching = !!me.offer && !!G.pl.f2.qz && G.qzr === 'f2'; me.cd = 0; me.hp = me.mx; D.hostMsg(me.id, { k: 'skill' }); const cast = me.cd > 0;
    const f = G.pl.f2; f.cd = 0; D.hostMsg('f2', { k: 'skill' }); const solverBlocked = f.cd <= 0;
    // 퀴즈 간격 확인
    const t0 = G.lastQz; return { watching, cast, solverBlocked, lastQz: t0 }; });
  await p.waitForTimeout(600);
  const pick = await p.evaluate(() => document.getElementById('sBattle').classList.contains('pick'));
  console.log(JSON.stringify(r), 'pickClassForWatcher', pick, 'ERR', JSON.stringify(errs)); await b.close();
})();
