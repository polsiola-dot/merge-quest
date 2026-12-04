// Run from the repo root: node tools/tests/motion.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(__URL); await p.waitForTimeout(400);
  const st = () => p.evaluate(() => ({ calm: document.documentElement.classList.contains('calm'), burst: getComputedStyle(document.querySelector('.burst')).animationName, bob: getComputedStyle(document.querySelector('.buddy .bob')).animationName, ctlCalm: __mb.buddyCtl.list[0] && __mb.buddyCtl.list[0].calm }));
  console.log('phone reduce, default', await st());
  await p.click('#hGear'); await p.waitForTimeout(200);
  console.log('note shown', await p.locator('.set-note').count());
  await p.screenshot({ path: (process.argv[2] || '/tmp') + '/motion_set.png' });
  await p.click('#sMotion'); await p.waitForTimeout(200);
  console.log('after turning on', await st(), await p.locator('#sMotion b').textContent(), 'note', await p.locator('.set-note').count());
  await p.reload(); await p.waitForTimeout(300);
  console.log('after reload', await st());
  await p.click('#hGear'); await p.click('#sMotion'); await p.waitForTimeout(200);
  console.log('turned off', await st());
  console.log('errors', errs);
  await b.close();
})();
