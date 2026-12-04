// Run from the repo root: node tools/tests/quest.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const errs = [], out = (process.argv[2] || '/tmp');
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => errs.push(e.message));
  const url = __URL;
  // A) an existing player: old bounties claimed (2048 + thaw), 20 levels cleared, 2 dailies, 3 skins
  await p.goto(__URL);
  await p.evaluate(() => { localStorage.clear();
    localStorage.setItem('mergeQuest.bounties.v1', JSON.stringify({ 2048: 1, thaw: 1 }));
    localStorage.setItem('mergeQuest.thawed.v1', '61');
    const pr = { stars: {}, cleared: {}, streak: 2 }; for (let i = 1; i <= 20; i++) { pr.stars[i] = i % 4 ? 3 : 2; pr.cleared[i] = 1; }
    localStorage.setItem('mergeQuest.progress.v1', JSON.stringify(pr));
    localStorage.setItem('mergeQuest.daily.v1', JSON.stringify({ won: { '2026-11-30': 3, '2026-12-01': 2 } }));
    localStorage.setItem('mergeQuest.skins.v1', JSON.stringify({ owned: ['classic', 'candy', 'ocean'], on: 'ocean' }));
    localStorage.setItem('mergeQuest.coins.v1', '1000'); });
  await p.reload(); await p.waitForTimeout(600);
  console.log('home dot:', await p.evaluate(() => document.getElementById('hMiles').className), '| label:', await p.evaluate(() => document.getElementById('hMiles').textContent.trim()));
  await p.evaluate(() => document.getElementById('hMiles').click()); await p.waitForTimeout(500);
  const info = () => p.evaluate(() => ({ pct: document.querySelector('.q-total b').textContent, sub: document.querySelector('.q-sub').textContent,
    collect: [...document.querySelectorAll('[data-collect]')].map(x => x.dataset.collect), chest: !!document.getElementById('qChest'), coins: __mb.state().coins }));
  console.log('A open:', JSON.stringify(await info()));
  await p.screenshot({ path: out + '/q_open.png' });
  await p.evaluate(() => document.querySelector('.card').scrollTop = 99999); await p.waitForTimeout(200); await p.screenshot({ path: out + '/q_bottom.png' });
  // collect everything, then the chest
  for (let i = 0; i < 30; i++) { const ok = await p.evaluate(() => { const b = document.querySelector('[data-collect]'); if (!b) return false; b.click(); return true; }); if (!ok) break; await p.waitForTimeout(60); }
  console.log('after collecting:', JSON.stringify(await info()));
  if (await p.evaluate(() => !!document.getElementById('qChest'))) { await p.evaluate(() => document.getElementById('qChest').click()); await p.waitForTimeout(200);
    console.log('after chest:', JSON.stringify(await info()), '| inv', JSON.stringify(await p.evaluate(() => __mb.state().inv))); }
  // B) play: a combo level should complete combo/merge steps live (toast + dot)
  await p.evaluate(() => __mb.startLevel(5)); await p.evaluate(() => { const b = document.querySelector('#overlay.show button.primary'); b && b.click(); });
  await p.evaluate(() => __mb.fire(0)); await p.waitForFunction(() => !__mb.state().busy); await p.waitForTimeout(200);
  console.log('stats after a level:', await p.evaluate(() => localStorage.getItem('mergeQuest.quest.v1').slice(0, 120)));
  // C) force 25%: mark steps done until 25% and collect the reward
  await p.evaluate(() => { const q = JSON.parse(localStorage.getItem('mergeQuest.quest.v1')); });
  console.log('errors', errs);
  await b.close();
})();
