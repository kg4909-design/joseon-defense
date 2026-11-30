const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [];
  const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.48'); }); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' }); 
  const r = await p.evaluate(() => { const o = {}; const ev = (t, init) => { const e = new Event(t, { cancelable: true, bubbles: true }); Object.assign(e, init || {}); (init && init.tgt || document).dispatchEvent(e); return e.defaultPrevented; };
    o.gesture = ev('gesturestart'); const w = new WheelEvent('wheel', { ctrlKey: true, cancelable: true, bubbles: true }); window.dispatchEvent(w); o.ctrlWheel = w.defaultPrevented;
    const w2 = new WheelEvent('wheel', { cancelable: true, bubbles: true }); window.dispatchEvent(w2); o.plainWheel = w2.defaultPrevented;
    const k = new KeyboardEvent('keydown', { key: '+', ctrlKey: true, cancelable: true, bubbles: true }); window.dispatchEvent(k); o.ctrlPlus = k.defaultPrevented;
    const k2 = new KeyboardEvent('keydown', { key: 'a', cancelable: true, bubbles: true }); window.dispatchEvent(k2); o.plainKey = k2.defaultPrevented;
    const t1 = new Event('touchend', { cancelable: true, bubbles: true }), t2 = new Event('touchend', { cancelable: true, bubbles: true }); const sb = document.getElementById('sBattle'); sb.dispatchEvent(t1); sb.dispatchEvent(t2); o.tap1 = t1.defaultPrevented; o.tap2 = t2.defaultPrevented; return o; });
  console.log(JSON.stringify(r), 'ERR', JSON.stringify(errs)); await b.close(); })();
