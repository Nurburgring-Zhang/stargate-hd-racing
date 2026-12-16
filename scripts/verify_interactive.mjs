import { firefox } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.env.PROBE_FILE || 'index.html';
const MIME = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg' };
function serve(port = 0) { return new Promise((resolve) => { const srv = http.createServer((req, res) => { const u = decodeURIComponent(new URL(req.url, 'http://x').pathname); const f = path.join(ROOT, u === '/' ? '/index.html' : u); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('nf'); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(f).toLowerCase()] || 'text/html; charset=utf-8', 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(res); }); srv.listen(port, '127.0.0.1', () => resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` })); }); }
const { srv, url } = await serve();
const browser = await firefox.launch({ headless: true });
const results = { file, checks: [], errors: [] };
const check = (name, ok, detail) => { results.checks.push({ name, ok: !!ok, detail }); console.log((ok ? 'PASS' : 'FAIL'), name, typeof detail === 'string' ? detail : JSON.stringify(detail)); };
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [], external = [];
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message.slice(0, 300)));
page.on('console', (m) => { if (m.type() === 'error') errors.push('[console.error] ' + m.text().slice(0, 300)); });
page.on('request', (r) => { const u = r.url(); if (!u.startsWith(url) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u); });
const load = async () => { await page.goto(url + '/' + file, { waitUntil: 'domcontentloaded' }); await page.waitForFunction(() => window.ready === true, null, { timeout: 120000 }); await page.waitForTimeout(900); };
const overlayOpen = () => page.evaluate(() => !document.getElementById('overlay').hidden);
const overlayText = () => page.evaluate(() => (document.getElementById('panel')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 220));
const closeOverlay = async () => { if (await overlayOpen()) { await page.keyboard.press('Escape'); await page.waitForTimeout(450); } };
const shot = (n) => page.screenshot({ path: path.join(ROOT, 'evidence', n) });

await load();
const basics = await page.evaluate(() => ({
  title: document.title, homeHidden: document.getElementById('home').hidden, loadHidden: document.getElementById('load').hidden,
  metaDesc: document.querySelector('meta[name=description]')?.content?.slice(0, 40), icon: document.querySelector('link[rel=icon]')?.getAttribute('href')?.slice(0, 26),
  vehicle: document.getElementById('vehicle')?.textContent, station: document.getElementById('station')?.textContent, event: document.getElementById('event')?.textContent,
  canvas: [document.getElementById('view').width, document.getElementById('view').height],
}));
check('page-ready-home', basics.homeHidden === false && basics.loadHidden === true, basics);
check('head-metadata', !!basics.metaDesc && String(basics.icon).startsWith('data:image/svg+xml,%3Csvg'), { desc: basics.metaDesc, icon: basics.icon });
await shot('vd-01-home.png');

// cars panel + car switch
await page.click('[data-act="cars"]'); await page.waitForTimeout(500);
let txt = await overlayText(); check('cars-panel-open', (await overlayOpen()) && txt.includes('140 辆赛车'), txt.slice(0, 60));
const car2 = await page.evaluate(() => { const b = [...document.querySelectorAll('#panel button')].find((x) => x.textContent.includes('绅蓝')); if (b) { b.click(); return b.textContent.replace(/\s+/g, ' ').trim().slice(0, 30); } return null; });
await page.waitForTimeout(600);
const vehAfter = await page.textContent('#vehicle');
if (await overlayOpen()) await closeOverlay();
check('car-switch', car2 && vehAfter === '绅蓝', { clicked: car2, vehicle: vehAfter });

// livery open/close
await page.click('[data-act="livery"]'); await page.waitForTimeout(400);
txt = await overlayText(); check('livery-panel', (await overlayOpen()) && txt.includes('PAINT STUDIO'), txt.slice(0, 60));
await closeOverlay();
// tune
await page.click('[data-act="tune"]'); await page.waitForTimeout(400);
txt = await overlayText(); check('tune-panel', (await overlayOpen()) && txt.includes('调校升级'), txt.slice(0, 60));
await closeOverlay();
// routes
await page.click('#place'); await page.waitForTimeout(500);
txt = await overlayText(); check('routes-panel', (await overlayOpen()) && txt.includes('66 ROUTES'), txt.slice(0, 60));
await closeOverlay();
// mode
await page.click('#mode'); await page.waitForTimeout(500);
txt = await overlayText(); check('mode-panel', (await overlayOpen()), txt.slice(0, 60));
await closeOverlay();
// settings
await page.click('[data-act="settings"]'); await page.waitForTimeout(400);
txt = await overlayText(); check('settings-panel', (await overlayOpen()), txt.slice(0, 60));
await closeOverlay();
// weather cycle
const w0 = await page.textContent('#weather'); await page.click('#weather'); await page.waitForTimeout(350); const w1 = await page.textContent('#weather');
await page.click('#weather'); await page.waitForTimeout(350); const w2 = await page.textContent('#weather');
check('weather-cycle', w0 !== w1 || w1 !== w2, { w0, w1, w2 });
// studio inspect enter/exit (do last among home tests)
await page.click('[data-act="inspect"]'); await page.waitForTimeout(900);
const inspectState = await page.evaluate(() => ({ overlay: !document.getElementById('overlay').hidden, home: !document.getElementById('home').hidden, text: (document.getElementById('panel')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 50) }));
await page.keyboard.press('Escape'); await page.waitForTimeout(700);
const afterInspect = await page.evaluate(() => ({ overlay: !document.getElementById('overlay').hidden, homeHidden: document.getElementById('home').hidden }));
check('inspect-enter-exit', afterInspect.homeHidden === false, { inspectState, afterInspect });

// ---- race flow on a fresh page ----
await load();
await page.click('#start');
await page.waitForFunction(() => document.getElementById('hud').hidden === false, null, { timeout: 30000 });
const signals = [];
for (let i = 0; i < 55; i++) { await page.waitForTimeout(150); const s = await page.evaluate(() => ({ signal: document.getElementById('signal').textContent, timer: document.getElementById('timer').textContent })); if (s.signal && !signals.includes(s.signal)) signals.push(s.signal); if (s.timer !== '00:00.00') break; }
const started = await page.evaluate(() => ({ homeHidden: document.getElementById('home').hidden, hudHidden: document.getElementById('hud').hidden, timer: document.getElementById('timer').textContent, signal: document.getElementById('signal').textContent, rank: document.getElementById('rank').textContent }));
check('race-started', started.hudHidden === false && started.timer !== '00:00.00', { started, signals });
await shot('vd-02-race-start.png');
await page.keyboard.down('KeyW');
const speedSamples = [];
for (let i = 1; i <= 3; i++) { await page.waitForTimeout(1000); speedSamples.push(await page.textContent('#km')); }
const s3 = await page.evaluate(() => ({ km: +document.getElementById('km').textContent, gear: document.getElementById('gear').textContent, timer: document.getElementById('timer').textContent, rank: document.getElementById('rank').textContent, progress: document.getElementById('miniProgressText').textContent }));
check('throttle-drive', s3.km >= 30 && +s3.timer.slice(-5) > 0, { speedSamples, s3 });
await page.keyboard.down('KeyA'); await page.waitForTimeout(900); await page.keyboard.up('KeyA');
await page.keyboard.down('ShiftLeft'); await page.waitForTimeout(1500);
const sBoost = await page.evaluate(() => ({ km: +document.getElementById('km').textContent, gear: document.getElementById('gear').textContent, timer: document.getElementById('timer').textContent, rank: document.getElementById('rank').textContent, nitro: document.getElementById('nitro')?.style?.width || document.getElementById('nitro')?.textContent }));
await shot('vd-03-race-boost.png');
await page.keyboard.up('ShiftLeft'); await page.keyboard.up('KeyW');
check('steer-nitro', sBoost.km >= 55, { boost: sBoost });
await page.keyboard.down('KeyS'); await page.waitForTimeout(1300); await page.keyboard.up('KeyS');
const afterBrake = await page.evaluate(() => ({ km: +document.getElementById('km').textContent, gear: document.getElementById('gear').textContent }));
check('brake', afterBrake.km < sBoost.km, { before: sBoost.km, afterBrake });
// camera + pause/resume
await page.keyboard.press('KeyC'); await page.waitForTimeout(500);
await page.keyboard.press('Escape'); await page.waitForTimeout(600);
const pause = { open: await overlayOpen(), text: await overlayText() };
await shot('vd-04-pause.png');
check('pause-overlay', pause.open && pause.text.includes('暂停'), pause.text.slice(0, 80));
const resumed = await (async () => { const btn = await page.evaluate(() => { const b = [...document.querySelectorAll('#panel button')].find((x) => x.textContent.includes('继续驾驶')); if (b) { b.click(); return true; } return false; }); await page.waitForTimeout(500); return { btn, open: await overlayOpen(), hud: await page.evaluate(() => !document.getElementById('hud').hidden) }; })();
check('resume-race', resumed.btn && !resumed.open && resumed.hud, resumed);
// exit to home
await page.keyboard.press('Escape'); await page.waitForTimeout(500);
const exited = await (async () => { const btn = await page.evaluate(() => { const b = [...document.querySelectorAll('#panel button')].find((x) => x.textContent.includes('退出比赛')); if (b) { b.click(); return true; } return false; }); await page.waitForTimeout(700); return { btn, open: await overlayOpen(), homeHidden: await page.evaluate(() => document.getElementById('home').hidden) }; })();
check('exit-to-home', exited.btn && !exited.open && exited.homeHidden === false, exited);

check('no-page-errors', errors.length === 0, errors);
check('no-external-requests', external.length === 0, external);
results.errors = errors; results.external = external;
fs.writeFileSync(path.join(ROOT, 'evidence', 'verify.json'), JSON.stringify(results, null, 2));
console.log('SUMMARY', results.checks.filter((c) => c.ok).length + '/' + results.checks.length, 'errors=' + errors.length, 'external=' + external.length);
await browser.close(); srv.close();
process.exit(results.checks.every((c) => c.ok) ? 0 : 1);
