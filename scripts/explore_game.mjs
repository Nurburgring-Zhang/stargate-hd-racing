import { firefox } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.env.PROBE_FILE || 'StarGate-星门竞速-V2.html';
function serve(port = 0) { return new Promise((resolve) => { const srv = http.createServer((req, res) => { const u = decodeURIComponent(new URL(req.url, 'http://x').pathname); const f = path.join(ROOT, u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return; } res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(res); }); srv.listen(port, '127.0.0.1', () => resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` })); }); }
const { srv, url } = await serve();
const browser = await firefox.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error') logs.push('[error] ' + m.text().slice(0, 300)); });
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message.slice(0, 300)));
await page.goto(url + '/' + encodeURI(file), { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.ready === true, null, { timeout: 90000 });
await page.waitForTimeout(1000);
const shot = (n) => page.screenshot({ path: path.join(ROOT, 'evidence', `game-${n}.png`) });
const H = () => page.evaluate(() => {
  const g = (id) => { const e = document.getElementById(id); return e ? { hidden: e.hidden, text: (e.textContent || '').trim().slice(0, 100) } : null; };
  const ov = document.getElementById('overlay'); const panel = document.getElementById('panel');
  return { home: g('home'), hud: g('hud'), overlay: g('overlay'), overlayTitle: panel ? (panel.textContent || '').trim().slice(0, 140) : null, km: g('km'), gear: g('gear'), timer: g('timer'), rank: g('rank'), progress: g('progress'), notice: g('notice'), signal: g('signal'), caption: g('caption'), load: g('load'), toast: g('toast') };
});
// click start
await page.click('#start');
console.log('after start click', JSON.stringify(await H()));
for (let i = 0; i < 6; i++) { await page.waitForTimeout(1000); const h = await H(); console.log('t+' + (i + 1) + 's', JSON.stringify({ home: h.home.hidden, hud: h.hud.hidden, overlay: h.overlay.hidden, km: h.km?.text, gear: h.gear?.text, timer: h.timer?.text, notice: h.notice?.text, signal: h.signal?.text, caption: h.caption?.text, title: h.overlayTitle?.slice(0, 40) })); }
await shot('01-after-start');
// press W 3s
await page.keyboard.down('KeyW');
for (let i = 0; i < 4; i++) { await page.waitForTimeout(1000); const h = await H(); console.log('W+' + (i + 1) + 's', JSON.stringify({ km: h.km?.text, gear: h.gear?.text, timer: h.timer?.text, rank: h.rank?.text, progress: h.progress?.text })); }
await shot('02-driving');
await page.keyboard.down('KeyA'); await page.waitForTimeout(1200); await page.keyboard.up('KeyA');
await page.keyboard.down('ShiftLeft'); await page.waitForTimeout(1500);
const hshift = await H(); console.log('boost', JSON.stringify({ km: hshift.km?.text, gear: hshift.gear?.text }));
await page.keyboard.up('ShiftLeft'); await page.keyboard.up('KeyW');
await shot('03-boost');
await page.keyboard.press('Escape'); await page.waitForTimeout(800);
console.log('pause', JSON.stringify(await H()));
await shot('04-pause');
console.log('logs', JSON.stringify(logs));
await browser.close(); srv.close();
