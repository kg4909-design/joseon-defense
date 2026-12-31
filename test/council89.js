const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.67'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { __dbg.hostCtl('start', { start: 10, dur: 120, diff: 'normal', wall: 0 }); __dbg.hostCtl('fight'); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => { const D = __dbg, G = D.G, me = G.pl[G.order[0]]; let n = 0; for (let s = 0; s < 3000 && !G.ev; s++) { G.food = 99; me.hp = me.mx; if (me.offer) { me.qrd = 0; if (me.qz && me.qs === 0) D.hostMsg(me.id, { k: 'qa', i: me.qz.a }); else D.hostMsg(me.id, { k: 'card', i: 0 }); } D.stepBattle(0.05); n++; }
    if (!G.ev) return { ev: false }; me.cd = 0; const f0 = G.food, u0 = G.upg; D.hostMsg(me.id, { k: 'skill' }); D.hostMsg(me.id, { k: 'upg' }); const blocked = me.cd <= 0 && G.upg === u0 && G.food === f0; return { ev: true, blocked, obj: G.obj }; });
  await p.waitForTimeout(600); const cls = await p.evaluate(() => document.getElementById('sBattle').classList.contains('evw'));
  console.log(JSON.stringify(r), 'evwClass', cls, 'ERR', JSON.stringify(errs)); await b.close();
})();
