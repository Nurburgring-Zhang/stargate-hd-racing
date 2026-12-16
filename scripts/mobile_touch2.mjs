import { firefox } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function serve(port = 0) { return new Promise((resolve) => { const srv = http.createServer((req, res) => { const u = decodeURIComponent(new URL(req.url, 'http://x').pathname); const f = path.join(ROOT, u === '/' ? '/index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return; } res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(res); }); srv.listen(port, '127.0.0.1', () => resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` })); }); }
const { srv, url } = await serve();
const browser = await firefox.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
const page = await ctx.newPage();
const logs = [];
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message.slice(0, 200)));
page.on('console', (m) => { if (m.type() === 'error') logs.push('[error] ' + m.text().slice(0, 200)); });
await page.goto(url + '/index.html', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
await page.waitForTimeout(500);
await page.tap('#start'); await page.waitForTimeout(4800);
// synthetic pointer hold: stub setPointerCapture for synthetic pointer ids (test harness only)
await page.evaluate(() => { window.__origSPC = Element.prototype.setPointerCapture; Element.prototype.setPointerCapture = function () { }; });
const box = await page.evaluate(() => { const b = document.querySelector('#touch [data-key="KeyW"]'); const r = b.getBoundingClientRect(); return { cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; });
await page.dispatchEvent('#touch [data-key="KeyW"]', 'pointerdown', { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true, clientX: box.cx, clientY: box.cy });
await page.waitForTimeout(2000);
console.log('after synthetic touch hold 2s', JSON.stringify(await page.evaluate(() => ({ km: document.getElementById('km').textContent, gear: document.getElementById('gear').textContent, timer: document.getElementById('timer').textContent, cls: document.querySelector('#touch [data-key="KeyW"]').className }))));
await page.screenshot({ path: path.join(ROOT, 'evidence', 'touch-mobile-drive.png') });
await page.dispatchEvent('#touch [data-key="KeyW"]', 'pointerup', { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true, clientX: box.cx, clientY: box.cy });
await page.evaluate(() => { Element.prototype.setPointerCapture = window.__origSPC; });
// revert pointer capture & check home screenshot
await page.tap('[data-act="pause"]'); await page.waitForTimeout(600);
console.log('paused overlay', JSON.stringify(await page.evaluate(() => ({ open: !document.getElementById('overlay').hidden, text: document.getElementById('panel').textContent.replace(/\s+/g, ' ').trim().slice(0, 80) }))));
await page.screenshot({ path: path.join(ROOT, 'evidence', 'touch-mobile-pause.png') });
console.log('logs', JSON.stringify(logs));
await browser.close(); srv.close();
