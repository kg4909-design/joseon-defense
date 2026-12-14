const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.60'); localStorage.setItem('jd_hid', '1'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); });
  await p.waitForTimeout(1200);
  await p.evaluate(() => { const G = __dbg.G; G.food = 900; G.baseHp = Math.max(1, G.baseHp - 40); G.repCd = 0; });
  await p.waitForTimeout(600);
  const top = (id) => p.evaluate((id) => { const e = document.getElementById(id); if (!e) return 'none'; const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { shown: getComputedStyle(e).display, top: t ? (t.id || t.className || t.tagName) : null }; }, id);
  for (const id of ['btnUp', 'btnRep', 'btnSummon', 'btnSumAll', 'btnSkill', 'btnPause', 'btnGear']) console.log(id, JSON.stringify(await top(id)));
  const s0 = await p.evaluate(() => ({ upg: __dbg.G.upg, food: __dbg.G.food, hp: __dbg.G.baseHp }));
  await p.click('#btnUp', { force: true, timeout: 3000 }).catch((e) => console.log('click btnUp err', e.message.slice(0, 60))); await p.waitForTimeout(400);
  if ((await top('btnRep')).shown !== 'none') await p.click('#btnRep', { force: true }).catch(() => {}); await p.waitForTimeout(400);
  const s1 = await p.evaluate(() => ({ upg: __dbg.G.upg, food: __dbg.G.food, hp: __dbg.G.baseHp }));
  console.log('before', JSON.stringify(s0), 'after', JSON.stringify(s1)); 
  // 실제 마우스 클릭(좌표 기준)
  const r = await p.evaluate(() => { const e = document.getElementById('btnUp').getBoundingClientRect(); return [e.x + e.width / 2, e.y + e.height / 2]; });
  await p.mouse.click(r[0], r[1]); await p.waitForTimeout(400); const s2 = await p.evaluate(() => ({ upg: __dbg.G.upg })); console.log('mouse click btnUp -> upg', s2.upg, '(위 after.upg=', s1.upg, ')');
  console.log('ERR', JSON.stringify(errs)); await b.close();
})();
