// Checks the version switch: the page, the login and typed text stay when the version changes, the choice survives a refresh,
// and each version applies its own colours and layout. node tests/versions.cjs [--w=1440]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const path = require('path');
const w = +(process.argv.find((a) => a.startsWith('--w='))?.slice(4) || 1440);
const base = 'file://' + path.resolve(__dirname, '../dist-single/index.html');
let bad = 0; const ok = (t, name) => { if (!t) bad++; console.log(`${t ? 'PASS' : 'FAIL'} ${name}`); };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: w, height: w > 800 ? 900 : 852 }, reducedMotion: 'reduce' }), p = await c.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  const v = () => p.evaluate(() => document.documentElement.dataset.v || '0');
  await p.goto(base + '#/'); await p.waitForSelector('.vbar');
  ok((await v()) === '14', 'Opens on version 14, Bento');
  await p.goto(base + '?v=0#/login'); await p.reload(); await p.locator('main input').first().fill('someone@example.com');
  await p.getByRole('button', { name: /^Next:/ }).click();
  ok((await v()) === '1', 'Next opens version 1');
  ok(p.url().endsWith('#/login') && (await p.locator('main input').first().inputValue()) === 'someone@example.com', 'Page and typed text stay when switching');
  await p.reload(); await p.waitForSelector('.vbar'); ok((await v()) === '1', 'Choice stays after a refresh');
  await p.getByRole('button', { name: /^Previous:/ }).click(); await p.getByRole('button', { name: /^Previous:/ }).click();
  ok((await v()) === '45', 'Previous goes from the first design to version 45');
  await p.evaluate(() => sessionStorage.setItem('spacely-web-session', JSON.stringify({ user: 'arjun', mode: 'partner' })));
  await p.goto(base + '#/partner'); await p.reload(); await p.waitForSelector('.desk');
  await p.locator('.vbn').click(); const d = p.getByRole('dialog');
  ok((await d.locator('.vgr li').count()) === 46 && (await d.locator('.vgr img').count()) === 46, 'Dialog lists 46 designs with pictures');
  await d.getByRole('button', { name: /^7\. / }).click(); ok((await v()) === '7' && (await p.locator('.desk h1').innerText()) === 'Hello Arjun', 'Dialog opens version 7 and the partner stays logged in');
  await p.locator('.vbn').click(); await p.keyboard.press('Escape'); ok((await p.getByRole('dialog').count()) === 0 && (await p.evaluate(() => document.activeElement.className)).includes('vbn'), 'Escape closes the dialog and focus returns');
  const looks = new Set();
  for (let n = 0; n < 46; n++) { await p.goto(`${base}?v=${n}&bar=0#/`); await p.waitForSelector('h1'); looks.add(await p.evaluate(() => { const g = (s, k) => getComputedStyle(document.querySelector(s))[k], r = getComputedStyle(document.documentElement); return [g('h1', 'fontFamily'), g('h1', 'fontSize'), r.getPropertyValue('--pri'), r.getPropertyValue('--hero')].join(); })); if (n === 3) ok((await v()) === '3' && !(await p.locator('.vbar').count()), '?v=3 opens version 3 and &bar=0 hides the bar'); }
  ok(looks.size === 46, `All 46 designs differ in type and colour (${looks.size})`);
  ok(!errs.length, 'No page errors ' + errs.slice(0, 3).join(' | '));
  await b.close(); console.log(bad ? `${bad} failed` : 'All passed'); process.exit(bad ? 1 : 0);
})();
