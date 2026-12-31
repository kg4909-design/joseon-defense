const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.68'); localStorage.setItem('jd_hid', '1'); });
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  const vis = await p.evaluate(() => { const c = document.getElementById('chkSm'); return !!c && c.checked && c.offsetParent !== null; });
  const run = async (sm) => { await p.evaluate((sm) => { __dbg.hostCtl('start', { start: 10, dur: 300, diff: 'normal', wall: 0, sm }); __dbg.hostCtl('fight'); }, sm); await p.waitForTimeout(500);
    return p.evaluate(() => { const D = __dbg, G = D.G, me = G.pl[G.order[0]]; let started = 0; for (let s = 0; s < 1200 && G.ph === 'battle'; s++) { G.food = 99; me.hp = me.mx; G.baseHp = G.baseMax; if (me.offer) { me.qrd = 0; if (me.qz && me.qs === 0) D.hostMsg(me.id, { k: 'qa', i: me.qz.a }); else D.hostMsg(me.id, { k: 'card', i: 0 }); } if (G.ev) D.hostMsg(me.id, { k: 'vote', i: 0 }); D.stepBattle(0.05); if (G.sm && G.sm.cur) started = 1; } return { started, noSm: G.noSm }; }); };
  const off = await run(0); const on = await run(1);
  console.log('checkbox visible+checked', vis, 'OFF', JSON.stringify(off), 'ON', JSON.stringify(on), 'ERR', JSON.stringify(errs)); await b.close();
})();
