const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [], o = {};
  const p = await (await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })).newPage();
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.50'); }); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' }); await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on'); await p.click('#btnStart'); await p.waitForTimeout(400);
  o.ei = await p.evaluate(async () => { const D = __dbg; const ei = D.R.map((r, i) => i).find((i) => { D.hostCtl('start', { start: i, dur: 300, diff: 'hard', wall: 0 }); return D.G.obj === 'e'; }); D.hostCtl('fight'); document.querySelectorAll('.screen').forEach((e) => e.classList.remove('on')); document.getElementById('sBattle').classList.add('on'); D.G.ph = 'battle'; D.G.pl[D.G.order[0]].role = 'archer'; await new Promise((r) => setTimeout(r, 800)); return ei; });
  o.vis = await p.evaluate(() => ['btnSkill', 'btnSummon', 'btnUp'].map((id) => getComputedStyle(document.getElementById(id)).display)); o.cls = await p.evaluate(() => document.getElementById('sBattle').className);
  await p.screenshot({ path: '/tmp/esc70.png' }); console.log(JSON.stringify(o), 'ERR', JSON.stringify(errs)); await b.close(); })();
