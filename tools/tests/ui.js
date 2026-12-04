// Run from the repo root: node tools/tests/ui.js [output-folder]
// Needs Playwright. Loads index.html straight from disk.
const __URL = 'file://' + require('path').resolve('index.html');
const { chromium, devices } = require('playwright');
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ ...devices['iPhone 13'] })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms) => st(f, Math.min(ms || 0, 5)); });
  await p.goto(__URL);
  await p.evaluate(() => { const st = {}, cl = {}; for (let i = 1; i <= 21; i++) { st[i] = 3; cl[i] = true; }
    localStorage.setItem('mergeQuest.progress.v1', JSON.stringify({ stars: st, fails: {}, cleared: cl, streak: 4 }));
    localStorage.setItem('mergeQuest.coins.v1', '3000'); });
  await p.reload(); await p.waitForTimeout(300);
  const S = () => p.evaluate(() => window.__mb.state());
  const idle = () => p.waitForFunction(() => !window.__mb.state().busy);
  const ov = () => p.evaluate(() => document.getElementById('overlay').classList.contains('show'));
  const xShown = () => p.evaluate(() => document.getElementById('xBtn').classList.contains('show'));
  const backShown = () => p.evaluate(() => document.getElementById('backBtn').classList.contains('show'));
  const home = () => p.evaluate(() => document.getElementById('home').classList.contains('show'));
  const card = () => p.evaluate(() => document.getElementById('card').innerText.slice(0, 40).replace(/\n/g, ' '));

  // ---- every home screen has ✕ and closes back to home
  for (const [btn, name] of [['#hMap', 'map'], ['#hShop', 'shop'], ['#hMiles', 'milestones'], ['#hBoard', 'scoreboard'], ['#hHelp', 'help'], ['#hGear', 'settings']]) {
    await p.click(btn); await p.waitForTimeout(80);
    ok(await ov() && await xShown(), `${name}: has ✕`);
    await p.click('#xBtn'); await p.waitForTimeout(80);
    ok(!(await ov()) && await home(), `${name}: ✕ returns home`);
  }
  // sub-screens have ‹ back
  await p.click('#hShop'); await p.click('#earnLink'); await p.waitForTimeout(60);
  ok(await backShown(), 'earn coins: has ‹ back');
  await p.click('#backBtn'); await p.waitForTimeout(60);
  ok((await card()).includes('Shop'), 'earn coins ‹ goes back to the Shop');
  await p.click('#xBtn');
  await p.click('#hGear'); await p.click('#sReset'); await p.waitForTimeout(60);
  ok(await backShown(), 'reset confirm: has ‹ back'); await p.click('#backBtn'); await p.waitForTimeout(60);
  ok((await card()).includes('Settings'), 'reset ‹ goes back to Settings'); await p.click('#xBtn');
  await p.click('#hHelp'); await p.click('#boardBtn'); await p.waitForTimeout(60);
  ok(await backShown(), 'scoreboard from help: has ‹'); await p.click('#backBtn'); await p.waitForTimeout(60);
  ok((await card()).includes('How to play'), 'scoreboard ‹ goes back to Help'); await p.click('#xBtn');
  await p.screenshot({ path: 'ui-home.png' });

  // ---- level intro ✕ -> map
  await p.evaluate(() => window.__mb.startLevel(22)); await p.waitForTimeout(100);
  ok(await xShown(), 'level intro has ✕'); await p.screenshot({ path: 'ui-intro.png' });
  ok(await p.evaluate(() => !['swapBtn', 'tSwap', 'tHammer', 'tUndo'].some(id => document.getElementById(id).classList.contains('locked'))), 'normal level 22: nothing locked');
  await p.click('#xBtn'); await p.waitForTimeout(80);
  ok((await card()).includes('Levels'), 'intro ✕ opens the map');
  await p.click('#xBtn'); await p.waitForTimeout(80);
  ok(!(await ov()), 'map ✕ returns to the game (attempt not over)');

  // ---- goal button + card
  await p.evaluate(() => window.__mb.startLevel(22)); await p.click('#playBtn'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !!document.querySelector('#goalBtn .dot.new')), 'goal button with pulsing red dot');
  await p.screenshot({ path: 'ui-goalrow.png' });
  await p.click('#goalBtn'); await p.waitForTimeout(100);
  ok(/goal/i.test(await card()) && await xShown(), 'goal card opens with ✕');
  await p.screenshot({ path: 'ui-goalcard.png' });
  await p.click('#xBtn'); await p.waitForTimeout(60);
  ok(!(await ov()) && await p.evaluate(() => !!document.querySelector('#goalBtn .dot:not(.new)')), 'goal card closes; dot stays (steady)');

  // ---- restart with streak cost
  await p.evaluate(() => window.__mb.fire(0)); await idle();
  await p.click('#restartBtn'); await p.waitForTimeout(80);
  ok((await card()).includes('Restart Level 22'), 'restart asks first');
  ok(await p.evaluate(() => /streak drops from 4 to 2/.test(document.getElementById('card').innerText)), 'restart warns about the streak');
  await p.screenshot({ path: 'ui-restart.png' });
  await p.click('#rsNo'); await p.waitForTimeout(50);
  ok((await S()).lv.used === 1, 'Keep playing keeps the attempt');
  await p.click('#restartBtn'); await p.click('#rsYes'); await p.waitForTimeout(100);
  let s = await S();
  ok(s.lv.used === 0, 'restart starts over');
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('mergeQuest.progress.v1')).streak) === 2, 'streak dropped by 2');

  // ---- locked helpers on level 20
  await p.evaluate(() => window.__mb.startLevel(20)); await p.click('#playBtn'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => ['swapBtn', 'tSwap', 'tHammer', 'tUndo'].every(id => document.getElementById(id).classList.contains('locked'))), 'Switch + helpers locked on level 20');
  await p.evaluate(() => window.__mb.state()); for (let i = 0; i < 3; i++) await p.evaluate(() => window.__mb.fire(1)).then(idle);
  ok(await p.evaluate(() => ['swapBtn', 'tSwap', 'tHammer', 'tUndo'].every(id => document.getElementById(id).classList.contains('locked'))), 'still locked after 3 more shots (no flip-flop)');
  const cur0 = (await S()).cur;
  await p.click('#swapBtn'); await p.waitForTimeout(60);
  ok((await S()).cur === cur0 && await p.evaluate(() => /No Switch/.test(document.getElementById('toast').textContent)), 'tapping locked Switch explains, does nothing');
  await p.screenshot({ path: 'ui-locked.png' });
  // lost on 20: no Undo offered
  await p.evaluate(() => { window.__mb.state().lv.shotsLeft = 1; }); await p.evaluate(() => window.__mb.fire(0)); await idle(); await p.waitForTimeout(80);
  ok(!(await p.evaluate(() => !!document.getElementById('goUndo'))), 'no Undo offered on a no-helper loss');
  ok(await xShown(), 'lost screen has ✕');
  await p.click('#xBtn'); await p.waitForTimeout(60);
  ok((await card()).includes('Levels'), 'lost ✕ opens the map');
  await p.click('#xBtn'); await p.waitForTimeout(60);
  ok(await home(), 'map ✕ after a finished attempt goes home');

  // ---- endless restart + game over ✕
  await p.click('#hEndless'); await p.waitForTimeout(100);
  await p.click('#restartBtn'); await p.waitForTimeout(60);
  ok((await card()).includes('new Endless game'), 'endless restart asks first'); await p.click('#xBtn');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close();
})();
