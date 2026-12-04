// Run from the repo root: node tools/tests/fit.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const sizes = process.argv.slice(3).map(s => s.split('x').map(Number));
  for (const [w, h, z] of sizes) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    for (let i = 0; i < 30; i++) { try { await p.goto(__URL); break; } catch (e) { await new Promise(r => setTimeout(r, 500)); } }
    await p.evaluate(() => {
      const pr = JSON.parse(localStorage.getItem('mergeQuest.progress.v1') || '{}');
      pr.streak = 3; pr.stars = pr.stars || {}; for (let i = 1; i <= 20; i++) { pr.stars[i] = 3; } pr.cleared = pr.cleared || {}; for (let i = 1; i <= 20; i++) pr.cleared[i] = 1;
      localStorage.setItem('mergeQuest.progress.v1', JSON.stringify(pr));
    });
    await p.reload(); await p.waitForTimeout(300);
    await p.evaluate(() => { __mb.setCoins(3352); __mb.showHome(); });
    await p.waitForTimeout(400);
    const over = await p.evaluate(() => {
      const W = innerWidth, H = innerHeight, bad = [];
      for (const el of document.querySelectorAll('#homeIn *')) {
        const r = el.getBoundingClientRect();
        if (r.width && (r.right > W + 1 || r.left < -1 || r.bottom > H + 1) && !el.closest('.cast') && !el.closest('svg')) bad.push(el.tagName + '.' + el.className + ' ' + Math.round(r.left) + '-' + Math.round(r.right) + ' b' + Math.round(r.bottom));
      }
      const d = document.querySelector('.dcard'); 
      return { bad: bad.slice(0, 8), dcardH: d && Math.round(d.getBoundingClientRect().height) };
    });
    console.log(w + 'x' + h, JSON.stringify(over));
    await p.screenshot({ path: `${(process.argv[2] || '/tmp')}/fit_${w}x${h}.png` });
    await p.close();
  }
  await b.close();
})();
