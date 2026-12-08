const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1000, height: 700 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.56'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle'; const me = G.pl[G.order[0]]; me.hp = me.mx = 1e5; G.en = []; for (let i = 0; i < 6; i++) { const e = D.spawn('grunt', 1, [me.x - 120 - i * 15, me.y + (i - 3) * 14]); e.hp = e.mx = 1e6; e.sp = 0; } });
  await p.waitForTimeout(500);
  await p.keyboard.down('ArrowRight'); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => { const G = __dbg.G, me = G.pl[G.order[0]]; return { face: __dbg.FACE.get('h' + me.id), x: Math.round(me.x) }; });
  await p.keyboard.up('ArrowRight');
  console.log(JSON.stringify(r), '(face=false면 오른쪽을 봄)', 'ERR', JSON.stringify(errs)); await b.close();
})();
