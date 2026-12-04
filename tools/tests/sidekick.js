// Run from the repo root: node tools/tests/sidekick.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }); p.on('pageerror', e => errs.push(e.message));
  await p.goto(__URL); await p.waitForTimeout(500);
  await p.evaluate(() => { window.__r = []; const s = __mb.side, r = s.react.bind(s); s.react = t => { __r.push(t); return r(t); }; });
  // level 5: one shot makes a 2-merge combo and wins
  await p.evaluate(() => __mb.startLevel(5)); await p.waitForTimeout(300);
  await p.evaluate(() => { const b = document.querySelector('#overlay.show button.primary'); b && b.click(); });
  await p.evaluate(() => __mb.fire(0)); await p.waitForFunction(() => !__mb.state().busy); await p.waitForTimeout(300);
  console.log('combo level:', await p.evaluate(() => __r.join(' ')), '| sidekick', await p.evaluate(() => __mb.side.kind));
  // endless with a nearly full board: one shot that doesn't merge -> worry
  await p.evaluate(() => { __r.length = 0; localStorage.setItem('mergeQuest.mode.v1', 'endless');
    const col = a => a; const g = [[2,4,8,16,32,64,128],[4,8,16,32,64,128,0],[8,16,32,64,128,0,0],[16,32,64,128,256,512,0],[32,64,128,256,512,1024,0]];
    localStorage.setItem('mergeQuest.save.v1', JSON.stringify({ g, cur: 2, nxt: 4, nxt2: 2, score: 0, maxV: 1024, minE: 1 })); });
  await p.reload(); await p.waitForTimeout(400);
  await p.evaluate(() => { window.__r = []; const s = __mb.side, r = s.react.bind(s); s.react = t => { __r.push(t); return r(t); }; __mb.playEndless(); });
  await p.waitForTimeout(300);
  await p.evaluate(() => __mb.fire(2)); await p.waitForFunction(() => !__mb.state().busy); await p.waitForTimeout(300);
  console.log('tight board:', await p.evaluate(() => __r.join(' ')), '| sidekick', await p.evaluate(() => __mb.side.kind));
  // home hides it, coming back brings it back
  await p.evaluate(() => __mb.showHome()); console.log('on home:', await p.evaluate(() => document.querySelector('#sideSpot .buddy') ? 'shown' : 'hidden'));
  await p.evaluate(() => __mb.playEndless()); await p.waitForTimeout(200); console.log('back in game:', await p.evaluate(() => document.querySelector('#sideSpot .buddy') ? 'shown' : 'hidden'));
  console.log('errors', errs);
  await b.close();
})();
