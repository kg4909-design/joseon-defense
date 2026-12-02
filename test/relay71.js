const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const net = require('net');
(async () => {
  const srv = net.createServer((s) => s.on('data', () => {})); await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const errs = [], o = {};
  const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.51'); localStorage.setItem('hdg_relay', 'ABCD'); }); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file:///home/claude/work/game/dist/index.html'); await p.waitForSelector('#bwj-intro', { state: 'detached' });
  o.loaded = await p.inputValue('#relayUrl');
  await p.evaluate(() => { document.getElementById('relayUrl').value = '방코드1234'; });
  await p.click('#btnCreate'); await p.waitForTimeout(500);
  o.after = await p.evaluate(() => [document.getElementById('relayUrl').value, document.getElementById('err').textContent]);
  console.log(JSON.stringify(o), 'ERR', JSON.stringify(errs)); await b.close(); srv.close();
})();
