const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.58'); localStorage.setItem('jd_hid', '1'); });
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/joseon-defense/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  await p.click('#btnSingle'); await p.waitForSelector('#sRoom.on');
  await p.evaluate(() => { const D = __dbg; D.hostCtl('start', { start: 0, dur: 300, diff: 'normal', wall: 0 }); D.hostCtl('fight'); });
  await p.waitForTimeout(1500);
  const pos = () => p.evaluate(() => { const h = __dbg.G.pl[__dbg.G.order[0]]; return [Math.round(h.x), Math.round(h.y)]; });
  const box = await p.locator('#stage').boundingBox(); const X = (f) => box.x + box.width * f, Y = (f) => box.y + box.height * f;
  const ring = () => p.evaluate(() => getComputedStyle(document.getElementById('joyRing')).display);
  let a = await pos(); console.log('start', a);
  // 1) 오른쪽 영역에서 끌기
  await p.mouse.move(X(0.7), Y(0.7)); await p.mouse.down(); await p.mouse.move(X(0.7) - 50, Y(0.7), { steps: 5 }); await p.waitForTimeout(700); let c = await pos(); console.log('drag-left in right zone', c, 'moved dx', c[0] - a[0], 'ring', await ring()); await p.mouse.up();
  console.log('ring after up', await ring());
  // 2) 아주 멀리 끈 뒤 반대로 → 빠르게 방향 전환
  await p.mouse.move(X(0.5), Y(0.7)); await p.mouse.down(); await p.mouse.move(X(0.5) + 250, Y(0.7), { steps: 8 }); await p.waitForTimeout(300); a = await pos();
  await p.mouse.move(X(0.5) + 250 - 130, Y(0.7), { steps: 4 }); await p.waitForTimeout(500); c = await pos(); console.log('far drag then reverse 130px: dx', c[0] - a[0], '(음수면 방향 전환 성공)'); await p.mouse.up();
  // 3) 오른쪽 버튼(소집) 눌림 → 이동 안 시작
  const f0 = await p.evaluate(() => __dbg.G.food); await p.click('#btnSummon'); await p.waitForTimeout(300); const f1 = await p.evaluate(() => __dbg.G.food); console.log('summon click food', f0, '->', f1, 'ring', await ring());
  // 4) 키보드 기본동작 막기
  const pd = await p.evaluate(() => { const r = {}; for (const k of ['ArrowUp', ' ', 'ArrowLeft', 'a']) { const ev = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }); document.body.dispatchEvent(ev); r[k === ' ' ? 'Space' : k] = ev.defaultPrevented; } document.body.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowUp', bubbles: true })); return r; }); console.log('preventDefault', JSON.stringify(pd));
  // 5) 유닛 탭 → 조이스틱 시작 안 함
  const up = await p.evaluate(() => { const D = __dbg, V = D.V; const i = (V.un || []).findIndex(Boolean); if (i < 0) return null; const s = D.slotPos(i, V.ax, V.ay); return s; });
  console.log('unit slot', up);
  console.log('ERR', JSON.stringify(errs)); await b.close();
})();
