const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1000, height: 700 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.55'); localStorage.setItem('jd_hid', '1'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  const r = await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); const G = D.G; G.ph = 'battle';
    const me = G.pl[G.order[0]]; me.role = 'admiral'; const o = {};
    // 1) 거북선 보유 시 카드 뽑기에 나오는가 (1000회)
    me.cards = { turtle: 1 }; let n = 0; for (let i = 0; i < 1000; i++) { D.offerCards(me); if (me.offer.includes('turtle')) n++; } o.turtleOffered = n;
    // 2) 다른 영웅은 거북선이 안 나오는가
    me.cards = { bow: 1 }; let m = 0; for (let i = 0; i < 1000; i++) { D.offerCards(me); if (me.offer.includes('turtle')) m++; } o.othersOffered = m;
    // 3) Lv5 달성 후 더 이상 안 나오는가
    me.cards = { turtle: 5 }; let k = 0; for (let i = 0; i < 300; i++) { D.offerCards(me); if (me.offer.includes('turtle')) k++; } o.atMax = k;
    // 4) 실제 업그레이드 경로: 거북선 4번 + 갑옷 → 진화 가능 + 진화
    me.cards = { turtle: 1 }; for (let i = 0; i < 4; i++) D.applyCard(me, 'turtle'); D.applyCard(me, 'armor'); o.lv = me.cards.turtle; o.elig = D.evoElig(me);
    D.applyCard(me, 'evo_turtle'); o.evo = !!me.cards.evo_turtle;
    return o; });
  console.log(JSON.stringify(r), 'ERR', JSON.stringify(errs)); await b.close();
})();
