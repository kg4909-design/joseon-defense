const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright'); const http = require('http'), fs = require('fs');
let ver = '{"v":"v0.52"}', hits = 0;
const srv = http.createServer((q, r) => { if (q.url.startsWith('/version.json')) { hits++; r.setHeader('content-type', 'application/json'); return r.end(ver); } if (q.url.startsWith('/index.html') || q.url === '/' || q.url.startsWith('/?')) { r.setHeader('content-type', 'text/html'); return r.end(fs.readFileSync('/home/claude/work/game/dist/index.html')); } r.statusCode = 404; r.end(); });
(async () => { await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port + '/'; const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }); const o = {}, errs = [];
  const mk = async () => { const p = await b.newPage({ viewport: { width: 1000, height: 700 } }); await p.addInitScript(() => { localStorage.setItem('jd_tut', '1'); localStorage.setItem('jd_upd_seen', 'v0.52'); }); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  // 1) 같은 버전: 아무 일 없음
  let p = await mk(); await p.goto(base); await p.waitForSelector('#bwj-intro', { state: 'detached' }); await p.waitForTimeout(2500); o.same = [await p.evaluate(() => !!document.getElementById('newVer')), p.url().includes('_v=')]; await p.close();
  // 2) 새 버전 + 처음 화면: 자동 새로고침(_v 붙음)
  ver = '{"v":"v0.99"}'; p = await mk(); await p.goto(base); await p.waitForTimeout(4500); o.idle = p.url().includes('_v=v0.99'); await p.close();
  // 3) 새 버전 + 혼자하기 중: 배너만
  ver = '{"v":"v0.52"}'; p = await mk(); await p.goto(base); await p.waitForSelector('#bwj-intro', { state: 'detached' }); await p.click('#btnSingle'); ver = '{"v":"v0.99"}'; await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(500); await p.evaluate(() => window.__chk && window.__chk()); await p.waitForTimeout(100); await p.evaluate(() => Object.defineProperty(document, 'hidden', { value: false, configurable: true })); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(1500); o.banner = [await p.evaluate(() => !!document.getElementById('newVer')), p.url().includes('_v=')];
  console.log(JSON.stringify(o), 'hits', hits, 'ERR', JSON.stringify(errs)); await b.close(); srv.close(); })();
