// Run from the repo root: node tools/tests/frost.js [output-folder]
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
  await p.evaluate(() => { const st = {}, cl = {}; for (let i = 1; i <= 36; i++) { st[i] = 3; cl[i] = true; }
    localStorage.setItem('mergeQuest.progress.v1', JSON.stringify({ stars: st, fails: {}, cleared: cl, streak: 0 })); });
  await p.reload(); await p.waitForTimeout(300);
  const S = () => p.evaluate(() => window.__mb.state());
  const idle = () => p.waitForFunction(() => !window.__mb.state().busy);

  // level 37 tutorial: shoot the 4 into column 1
  await p.evaluate(() => window.__mb.startLevel(37)); await p.waitForTimeout(150);
  await p.screenshot({ path: 'fr-intro.png' });
  await p.click('#playBtn'); await p.waitForTimeout(200);
  await p.screenshot({ path: 'fr-37.png' });
  await p.evaluate(() => window.__mb.fire(1)); await idle(); await p.waitForTimeout(50);
  let s = await S();
  console.log('L37 after one shot', JSON.stringify(s.grid), 'result', s.lv.result, 'thawed', s.lv.thawed);
  ok(s.lv.thawed === 1 && s.lv.result === 'won', 'level 37: one shot thaws the 8 and wins');

  // level 38 with the bot
  const { playAttempt } = require('/home/user/merge-quest/tools/bot.js');
  let wins = 0;
  for (const n of [38, 38, 38]) { await p.evaluate(n => { window.__mb.startLevel(n); document.getElementById('playBtn').click(); }, n); const r = await playAttempt(p); if (r.result === 'won') wins++; }
  ok(wins === 3, 'level 38 (scripted) won by the bot 3/3: ' + wins);

  // hammer on ice thaws instead of smashing
  await p.evaluate(() => { window.__mb.setCoins(1000); window.__mb.startLevel(40); document.getElementById('playBtn').click(); });
  s = await S();
  const before = s.grid.flat().filter(v => v <= -4).length;
  await p.evaluate(() => { window.__mb.toggleTool('hammer'); const g = window.__mb.state().grid;
    for (let c = 0; c < g.length; c++) for (let r = 0; r < g[c].length; r++) if (g[c][r] <= -4) return window.__mb.useToolAt(c, r); });
  await idle(); s = await S();
  ok(s.grid.flat().filter(v => v <= -4).length === before - 1 && s.lv.thawed >= 1, 'hammer thaws one frozen block');

  // heater: blocked on a Thaw goal (42), gifted and working on 45
  await p.evaluate(() => window.__mb.startLevel(42)); await p.waitForTimeout(150);
  ok(await p.evaluate(() => { const b = document.querySelector('.boost[data-b="heater"]'); return !!b && b.disabled && /Not here/.test(b.textContent); }), 'heater blocked on Thaw-goal level 42');
  ok((await S()).inv.heater === 0, 'no gift on 42 any more');
  await p.screenshot({ path: 'fr-42.png' });
  await p.evaluate(() => window.__mb.startLevel(38)); await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.querySelector('.boost')), 'no boosters on scripted tutorial 38');
  await p.evaluate(() => window.__mb.startLevel(45)); await p.waitForTimeout(150);
  ok((await S()).inv.heater === 1, 'level 45 gives one free Heater');
  await p.screenshot({ path: 'fr-45.png' });
  await p.click('.boost[data-b="heater"]'); await p.click('#playBtn'); await p.waitForTimeout(100); await idle();
  s = await S();
  ok(s.grid.flat().filter(v => v <= -4).length === 0, 'heater thawed every block on 45');
  ok(s.inv.heater === 0, 'heater used from stock (no coins)');

  // snowfall on level 46
  await p.evaluate(() => { window.__mb.startLevel(46); document.getElementById('playBtn').click(); });
  for (let i = 0; i < 5; i++) { await p.evaluate(i => window.__mb.fire(i % 5), i); await idle(); }
  s = await S();
  ok(s.grid.flat().some(v => v <= -4), 'snowfall dropped a frozen block after 5 shots');
  await p.waitForTimeout(400); await p.screenshot({ path: 'fr-46.png' });

  // map and milestones
  await p.evaluate(() => window.__mb.showMap()); await p.waitForTimeout(200);
  await p.evaluate(() => document.getElementById('world3').scrollIntoView()); await p.waitForTimeout(100);
  await p.screenshot({ path: 'fr-map.png' });
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close();
})();
