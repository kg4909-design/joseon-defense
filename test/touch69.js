const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [], o = {};
  const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }); const p = await ctx.newPage();
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.52'); }); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' }); await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.click('#btnStart'); await p.waitForTimeout(500);
  // 빠른 연속 탭: 전투 화면에서 카드/문제 버튼 흉내
  await p.evaluate(() => { const sc = document.querySelector('.screen.on'); window.__scr = sc && sc.id; }); o.scr = await p.evaluate(() => window.__scr); o.rapid = await p.evaluate(async () => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'hard', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle'; let n = 0; const b = document.createElement('button'); b.style.cssText = 'position:absolute;left:10px;top:10px;width:80px;height:50px;z-index:99999'; b.onclick = () => { window.__n = (window.__n || 0) + 1; }; document.getElementById('sBattle').appendChild(b); window.__rb = b; return 1; });
  const bb = await p.evaluate(() => { const r = window.__rb.getBoundingClientRect(); return { x: r.x, y: r.y }; });
  for (let i = 0; i < 5; i++) { await p.touchscreen.tap(bb.x + 20, bb.y + 20); await p.waitForTimeout(80); }
  o.clicks = await p.evaluate(() => window.__n || 0);
  // 화살비 이펙트: 궁수로 시전 후 캡처
  o.arw = await p.evaluate(async () => { const D = __dbg, G = D.G; const me = G.pl[G.order[0]]; me.role = 'archer'; me.cd = 0; for (let i = 0; i < 6; i++) D.spawn('grunt', 1, [me.x + 80 + i * 20, me.y + (i % 3) * 30]); me.x = 480; me.y = 270; G.en = []; for (let i = 0; i < 6; i++) D.spawn('grunt', 1, [me.x + 40 + i * 22, me.y - 30 + (i % 3) * 30]); D.hostMsg(me.id, { k: 'skill' }); D.stepBattle(0.02); return [G.fx.filter((f) => f[3] === 'arw').length, G.en.length]; });
  await p.waitForTimeout(120); await p.screenshot({ path: '/tmp/arw69.png', clip: { x: 150, y: 130, width: 520, height: 230 } });
  console.log(JSON.stringify(o), 'ERR', JSON.stringify(errs)); await b.close(); })();
