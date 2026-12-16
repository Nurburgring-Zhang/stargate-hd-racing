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
page.on('console', (m) => { if (m.type() === 'error') logs.push('[error] ' + m.text().slice(0, 240)); });
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message.slice(0, 240)));
await page.goto(url + '/' + encodeURI(file), { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.ready === true, null, { timeout: 90000 });
await page.waitForTimeout(900);
const shot = (n) => page.screenshot({ path: path.join(ROOT, 'evidence', `v2home-${n}.png`) });
const P = () => page.evaluate(() => { const o = document.getElementById('overlay'); const p = document.getElementById('panel'); return { open: !o.hidden, head: p?.querySelector('.headrow')?.textContent?.trim().slice(0, 80), buttons: [...(p?.querySelectorAll('button') || [])].map((b) => (b.textContent || '').trim().slice(0, 18)).filter(Boolean).slice(0, 26), text: (p?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 360) }; });
const closeBtn = async () => { const ok = await page.evaluate(() => { const b = document.querySelector('#panel .headrow button'); if (b) { b.click(); return true; } return false; }); await page.waitForTimeout(450); return ok; };
const acts = ['cars', 'tune', 'livery'];
for (const act of acts) {
  await page.click(`[data-act="${act}"]`); await page.waitForTimeout(600);
  console.log('==', act, JSON.stringify(await P()));
  await shot(act);
  console.log(' close', await closeBtn(), 'open?', await page.evaluate(() => !document.getElementById('overlay').hidden));
}
for (const [act, sel] of [['routes', '#place'], ['mode', '#mode'], ['settings', '[data-act="settings"]']]) {
  await page.click(sel); await page.waitForTimeout(600);
  console.log('==', act, JSON.stringify(await P()));
  await shot(act);
  console.log(' close', await closeBtn());
}
// inspect / studio (no overlay)
await page.click('[data-act="inspect"]'); await page.waitForTimeout(1400);
console.log('inspect state', JSON.stringify(await page.evaluate(() => ({ homeHidden: document.getElementById('home').hidden, overlay: !document.getElementById('overlay').hidden, bodyText: document.body.innerText.replace(/\s+/g, ' ').slice(0, 300) }))));
await shot('inspect');
await page.waitForTimeout(800);
// click around studio? inspect buttons visible?
console.log('inspect buttons', JSON.stringify(await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => b.offsetParent !== null).map((b) => (b.textContent || b.getAttribute('aria-label') || '').trim().slice(0, 22)).filter(Boolean).slice(0, 40))));
await shot('inspect2');
await page.keyboard.press('Escape'); await page.waitForTimeout(800);
console.log('after inspect esc', JSON.stringify(await page.evaluate(() => ({ homeHidden: document.getElementById('home').hidden, overlay: !document.getElementById('overlay').hidden }))));
console.log('logs', JSON.stringify(logs));
await browser.close(); srv.close();
