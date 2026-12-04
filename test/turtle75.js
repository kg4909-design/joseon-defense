const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [], o = {};
  const p = await b.newPage({ viewport: { width: 1000, height: 700 } }); await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.53'); }); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' }); await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on'); await p.evaluate(() => document.querySelector('#roleRow button[data-r="admiral"]').click()); await p.click('#btnStart'); await p.waitForTimeout(400);
  o.r = await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle'; const me = G.pl[G.order[0]]; me.role = 'admiral'; me.hp = me.mx = 99999; const r = {};
    const run = (label) => { G.en = []; for (let i = 0; i < 12; i++) { const e = D.spawn('grunt', 1, [me.x + 70 + (i % 4) * 40, me.y - 60 + Math.floor(i / 4) * 60]); e.hp = e.mx = 1e6; e.sp = 0; } me.tt = 0; const hp0 = G.en.reduce((a, e) => a + e.hp, 0); for (let i = 0; i < 20; i++) { me.cn = 999; me.tt = i === 0 ? 0 : me.tt; D.stepBattle(1 / 30); } const hp1 = G.en.reduce((a, e) => a + e.hp, 0); r[label] = Math.round(hp0 - hp1) + '/' + G.en.length + ' tt=' + (me.tt || 0).toFixed(2); };
    me.cards = { turtle: 5 }; D.applyCard(me, 'turtle'); me.cards.turtle = 5; run('base');
    me.cards.cannon = 1; D.applyCard(me, 'armor'); r.syn1 = !!(me.sy && me.sy.turtle); run('withCannon');
    me.cards.cannon = 5; D.applyCard(me, 'cannon'); me.cards.cannon = 5; r.tc = !!me.sx.tc; r.info = G.info && G.info.tt; run('special');
    r.elig = D.evoElig ? D.evoElig(me) : 'nohook'; D.applyCard(me, 'evo_turtle'); me.cards.turtle = 5; run('evo'); return r; });
  console.log(JSON.stringify(o), 'ERR', JSON.stringify(errs)); await b.close(); })();
