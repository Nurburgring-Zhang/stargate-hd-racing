import { firefox } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const URL0 = process.env.LIVE_URL || 'https://nurburgring-zhang.github.io/stargate-hd-racing/';
const browser = await firefox.launch({ headless: true });
const out = { url: URL0 };

// ---------- desktop ----------
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [], external = [];
  page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message.slice(0, 200)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('[error] ' + m.text().slice(0, 200)); });
  page.on('request', (r) => { const u = r.url(); if (!u.startsWith(URL0) && !u.startsWith('data:') && !u.startsWith('blob:')) external.push(u); });
  const t0 = Date.now();
  const resp = await page.goto(URL0, { waitUntil: 'domcontentloaded', timeout: 120000 });
  const httpStatus = resp.status();
  await page.waitForFunction(() => window.ready === true, null, { timeout: 180000 });
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(ROOT, 'evidence', 'live-home.png') });
  await page.click('[data-act="cars"]'); await page.waitForTimeout(500);
  const carsPanel = await page.evaluate(() => ({ open: !document.getElementById('overlay').hidden, has140: document.getElementById('panel').textContent.includes('140 辆赛车') }));
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  await page.click('#start');
  await page.waitForFunction(() => document.getElementById('hud').hidden === false, null, { timeout: 30000 });
  await page.waitForFunction(() => document.getElementById('timer').textContent !== '00:00.00', null, { timeout: 15000 });
  await page.keyboard.down('KeyW'); await page.waitForTimeout(2800);
  await page.keyboard.down('ShiftLeft'); await page.waitForTimeout(1200);
  const driving = await page.evaluate(() => ({ km: +document.getElementById('km').textContent, gear: document.getElementById('gear').textContent, timer: document.getElementById('timer').textContent, rank: document.getElementById('rank').textContent }));
  await page.screenshot({ path: path.join(ROOT, 'evidence', 'live-race.png') });
  await page.keyboard.up('ShiftLeft'); await page.keyboard.up('KeyW');
  await page.keyboard.press('Escape'); await page.waitForTimeout(600);
  const pause = await page.evaluate(() => ({ open: !document.getElementById('overlay').hidden, text: (document.getElementById('panel').textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) }));
  const resumed = await page.evaluate(() => { const b = [...document.querySelectorAll('#panel button')].find((x) => x.textContent.includes('继续驾驶')); if (b) { b.click(); return true; } return false; });
  await page.waitForTimeout(500);
  const afterResume = await page.evaluate(() => ({ open: !document.getElementById('overlay').hidden, hud: !document.getElementById('hud').hidden }));
  out.desktop = { httpStatus, loadMs, carsPanel, driving, pause, resumed, afterResume, errors, external };
  await page.close();
}

// ---------- mobile coarse pointer ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message.slice(0, 200)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('[error] ' + m.text().slice(0, 200)); });
  await page.goto(URL0, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await page.waitForFunction(() => window.ready === true, null, { timeout: 180000 });
  await page.waitForTimeout(800);
  const layout = await page.evaluate(() => ({ iw: innerWidth, sw: document.documentElement.scrollWidth, coarse: matchMedia('(pointer:coarse)').matches }));
  await page.tap('#start'); await page.waitForTimeout(4800);
  const touch = await page.evaluate(() => ({ touchDisplay: getComputedStyle(document.getElementById('touch')).display, hudHidden: document.getElementById('hud').hidden }));
  await page.evaluate(() => { window.__origSPC = Element.prototype.setPointerCapture; Element.prototype.setPointerCapture = function () { }; });
  const box = await page.evaluate(() => { const b = document.querySelector('#touch [data-key="KeyW"]'); const r = b.getBoundingClientRect(); return { cx: r.x + r.width / 2, cy: r.y + r.height / 2 }; });
  await page.dispatchEvent('#touch [data-key="KeyW"]', 'pointerdown', { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true, clientX: box.cx, clientY: box.cy });
  await page.waitForTimeout(2000);
  const drive = await page.evaluate(() => ({ km: +document.getElementById('km').textContent, gear: document.getElementById('gear').textContent, cls: document.querySelector('#touch [data-key="KeyW"]').className }));
  await page.screenshot({ path: path.join(ROOT, 'evidence', 'live-mobile-drive.png') });
  await page.dispatchEvent('#touch [data-key="KeyW"]', 'pointerup', { pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true, cancelable: true, clientX: box.cx, clientY: box.cy });
  out.mobile = { layout, touch, drive, errors };
  await ctx.close();
}
fs.writeFileSync(path.join(ROOT, 'evidence', 'live-verify.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
await browser.close();
