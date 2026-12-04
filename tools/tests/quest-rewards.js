// Run from the repo root: node tools/tests/quest-rewards.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const errs = [], out = (process.argv[2] || '/tmp');
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(__URL);
  // a player who has done 13 of 49 steps (26%), nothing collected
  await p.evaluate(() => { localStorage.clear();
    const done = {}; ['merges:0','merges:1','bigMerge:0','combo:0','combo:1','first2048:0','first4k:0','stars:0','stars:1','world1:0','hard:0','stones:0','thaws:0'].forEach(k => done[k] = 1);
    localStorage.setItem('mergeQuest.quest.v1', JSON.stringify({ stats: { merges: 1200, bigMerge: 5, bestCombo: 6, stones: 30, maxBlock: 4096, flags: {} }, done, got: {}, chests: 0, rewards: {}, seen: [] })); });
  await p.reload(); await p.waitForTimeout(500);
  console.log('home button:', await p.evaluate(() => document.getElementById('hMiles').className));
  await p.evaluate(() => document.getElementById('hMiles').click()); await p.waitForTimeout(400);
  console.log('NEW tags on first visit:', await p.evaluate(() => document.querySelectorAll('.q-new').length), '| toast:', await p.evaluate(() => document.getElementById('toast').classList.contains('show')));
  console.log('reward ready:', await p.evaluate(() => [...document.querySelectorAll('.q-rw.ready')].map(x => x.dataset.reward)));
  await p.screenshot({ path: out + '/q_reward.png' });
  await p.evaluate(() => document.querySelector('[data-reward="25"]').click()); await p.waitForTimeout(300);
  console.log('skin now:', await p.evaluate(() => JSON.parse(localStorage.getItem('mergeQuest.skins.v1')).on), '| reward state:', await p.evaluate(() => document.querySelector('.q-rw').className));
  await p.evaluate(() => __mb.showShop('skins')); await p.waitForTimeout(300); await p.screenshot({ path: out + '/q_shop_skins.png' });
  await p.evaluate(() => __mb.showShop('style')); await p.waitForTimeout(300); await p.evaluate(() => document.querySelector('.card').scrollTop = 99999); await p.waitForTimeout(200); await p.screenshot({ path: out + '/q_shop_style.png' });
  await p.evaluate(() => __mb.startLevel(1)); await p.evaluate(() => { const b = document.querySelector('#overlay.show button.primary'); b && b.click(); }); await p.waitForTimeout(600);
  await p.screenshot({ path: out + '/q_goldskin.png' });
  console.log('errors', errs);
  await b.close();
})();
