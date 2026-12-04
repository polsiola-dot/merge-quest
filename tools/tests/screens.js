// Run from the repo root: node tools/tests/screens.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright'); const path = require('path');
const url = __URL;
(async () => {
  const b = await chromium.launch(); const out = (process.argv[2] || '/tmp'); const errs = [];
  const page = async (w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => errs.push('failed ' + r.url())); await p.goto(__URL); await p.waitForTimeout(900); return p; };
  for (const [w, h] of [[390, 844], [360, 740], [430, 932], [1280, 800]]) {
    const p = await page(w, h); await p.screenshot({ path: `${out}/home_${w}x${h}.png` }); await p.close();
  }
  const p = await page(390, 844);
  await p.evaluate(() => { const pr = JSON.parse(localStorage.getItem('mergeQuest.progress.v1') || '{}'); pr.stars = {}; pr.cleared = {}; for (let i = 1; i <= 40; i++) { pr.stars[i] = 3; pr.cleared[i] = 1; } localStorage.setItem('mergeQuest.progress.v1', JSON.stringify(pr)); });
  for (const n of [10, 30, 42]) {
    await p.evaluate(n => __mb.startLevel(n), n); await p.waitForTimeout(300);
    await p.evaluate(() => { const b = document.querySelector('#overlay button.primary'); b && b.click(); }); await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/game_${n}.png` });
  }
  for (const sk of ['royal', 'quarry', 'ocean']) {
    await p.evaluate(sk => __mb.applySkin(sk), sk); await p.waitForTimeout(500);
    await p.screenshot({ path: `${out}/skin_${sk}.png` });
  }
  await p.evaluate(() => __mb.applySkin('classic'));
  await p.evaluate(() => __mb.showMap()); await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}/map.png` });
  console.log('errors', errs);
  await b.close();
})();
