const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1000, height: 700 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.56'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  const o = await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle'; const me = G.pl[G.order[0]], r = {};
    // A) 쓰러진 영웅 + 의원 카드 → 일어나는가
    me.hp = 0; me.down = 20; D.applyCard(me, 'heal'); r.heal = { down: me.down, hpPct: Math.round(me.hp / me.mx * 100) };
    me.hp = 0; me.down = 20; r.evPct = null;
    // B) 일괄 소집
    G.food = 100000; G.units = []; const open0 = D.G.units.length; D.hostMsg(me.id, { k: 'summonAll' }); r.sum = { units: G.units.filter(Boolean).length, food: G.food < 100000 };
    G.food = 0; const before = G.units.filter(Boolean).length; D.hostMsg(me.id, { k: 'summonAll' }); r.noFood = G.units.filter(Boolean).length === before;
    return r; });
  console.log(JSON.stringify(o));
  // C) 방향: 적 쪽(왼쪽)으로 사격 킥을 주면서 오른쪽으로 걷는 중 → 오른쪽을 봐야 함(FACE=false)
  const f = await p.evaluate(() => 1);
  console.log('버튼', await p.evaluate(() => !!document.getElementById('btnSumAll')), 'ERR', JSON.stringify(errs)); await b.close();
})();
