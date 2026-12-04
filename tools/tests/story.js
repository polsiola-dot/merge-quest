// Run from the repo root: node tools/tests/story.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const errs = [], out = (process.argv[2] || '/tmp');
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => errs.push('failed ' + r.url()));
  await p.goto(__URL);
  const setStars = n => p.evaluate(n => { const pr = { stars: {}, cleared: {}, streak: 0 }; let left = n;
    for (let i = 1; i <= 48 && left > 0; i++) { const s = Math.min(3, left); pr.stars[i] = s; pr.cleared[i] = 1; left -= s; }
    localStorage.setItem('mergeQuest.progress.v1', JSON.stringify(pr)); }, n);
  await p.evaluate(() => localStorage.clear()); await setStars(14);
  await p.reload(); await p.waitForTimeout(700);
  await p.screenshot({ path: out + '/s_home.png' });
  console.log('home: pill', await p.evaluate(() => document.querySelector('#hStars .val').textContent), '| kingdom', await p.evaluate(() => document.getElementById('hKingdom').textContent.trim()), '| dot', await p.evaluate(() => !!document.querySelector('#hKingdom .qdot')));
  await p.evaluate(() => document.getElementById('hKingdom').click()); await p.waitForTimeout(400);
  await p.screenshot({ path: out + '/s_story0.png' });
  for (let i = 0; i < 2; i++) { await p.evaluate(() => document.getElementById('stGo').click()); await p.waitForTimeout(700); }
  await p.screenshot({ path: out + '/s_story2.png' });
  await p.waitForTimeout(1200); await p.screenshot({ path: out + '/s_story2b.png' });
  console.log('after 2 steps:', await p.evaluate(() => localStorage.getItem('mergeQuest.story.v1')), '| left', await p.evaluate(() => document.querySelector('.st-bal b').textContent));
  // finish chapter 1
  await setStars(60); await p.evaluate(() => __mb.showHome()); await p.evaluate(() => document.getElementById('hKingdom').click());
  for (let i = 0; i < 6; i++) { await p.evaluate(() => document.getElementById('stGo') && document.getElementById('stGo').click()); await p.waitForTimeout(150); }
  await p.waitForTimeout(400); await p.screenshot({ path: out + '/s_story_done.png' });
  await p.waitForTimeout(1900); await p.screenshot({ path: out + '/s_friend.png' });
  await p.evaluate(() => document.getElementById('closeBtn').click()); await p.waitForTimeout(600);
  await p.screenshot({ path: out + '/s_home_friend.png' });
  console.log('friends on home:', await p.evaluate(() => [...document.querySelectorAll('.friend.home')].map(x => x.className)));
  // win screen nudge: win level 5 with spare stars
  await p.evaluate(() => __mb.startLevel(5)); await p.evaluate(() => { const b = document.querySelector('#overlay.show button.primary'); b && b.click(); });
  await p.evaluate(() => __mb.fire(0)); await p.waitForFunction(() => !__mb.state().busy); await p.waitForTimeout(700);
  console.log('win nudge:', await p.evaluate(() => !!document.getElementById('storyBtn')));
  await p.screenshot({ path: out + '/s_win.png' });
  console.log('errors', errs);
  await b.close();
})();
