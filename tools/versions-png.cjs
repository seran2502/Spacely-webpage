// Saves PNG screens of every version, one folder per version. node tools/versions-png.cjs --out=dir [--v=1-45] [--scale=2]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const fs = require('fs'), path = require('path');
const arg = Object.fromEntries(process.argv.slice(2).map((a) => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const base = 'file://' + path.resolve(__dirname, '../dist-single/index.html'), out = arg.out || 'versions-png';
const [from, to] = String(arg.v || '1-45').split('-').map(Number);
// name, route, who is logged in, phone, whole page
const SHOTS = [
  ['01-home-page', '/', 0, 0, 1], ['02-search', '/explore'], ['03-search-map', '/explore?view=map'], ['04-space-details', '/property/ambattur-warehouse'], ['05-spacely-login', '/login'], ['06-seeker-home', '/home', 'seeker'],
  ['07-partner-login', '/login?for=partner'], ['08-partner-overview', '/partner', 'partner'], ['09-partner-listings', '/partner/listings', 'partner'], ['10-administrator-login', '/admin/login'], ['11-administrator-overview', '/admin', 'admin'],
  ['12-phone-home-page', '/', 0, 1], ['13-phone-search', '/explore', 0, 1], ['14-phone-space-details', '/property/ambattur-warehouse', 0, 1], ['15-phone-login', '/login', 0, 1], ['16-phone-partner-overview', '/partner', 'partner', 1],
];
(async () => {
  const b = await chromium.launch(), q = [];
  for (let v = from; v <= (to || from); v++) for (const s of SHOTS) q.push([v, s]);
  await Promise.all([0, 1, 2, 3].map(async () => {
    for (let j; (j = q.shift());) {
      const [v, [name, route, who, phone, full]] = j, w = phone ? 393 : 1440, h = phone ? 852 : 1024;
      const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: +(arg.scale || 2), reducedMotion: 'reduce', hasTouch: !!phone }), p = await c.newPage();
      await p.addInitScript((s) => {
        if (s === 'seeker') sessionStorage.setItem('spacely-web-session', JSON.stringify({ user: 'priya', mode: 'seeker' }));
        if (s === 'partner') sessionStorage.setItem('spacely-web-session', JSON.stringify({ user: 'arjun', mode: 'partner' }));
        if (s === 'admin') sessionStorage.setItem('spacely-web-admin', JSON.stringify({ id: 'nandhini', seen: Date.now() }));
      }, who);
      await p.goto(`${base}?v=${v}&bar=0#${route}`); await p.addStyleTag({ content: 'html{scrollbar-gutter:auto!important}::-webkit-scrollbar{display:none}' }); await p.waitForSelector('h1');
      if (full) { const H = await p.evaluate(() => document.documentElement.scrollHeight); await p.setViewportSize({ width: w, height: H }); }
      await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700);
      const dir = path.join(out, String(v).padStart(2, '0') + '-' + (await p.evaluate(() => document.documentElement.dataset.name)));
      fs.mkdirSync(dir, { recursive: true }); await p.screenshot({ path: path.join(dir, name + '.png') }); await c.close();
    }
  }));
  await b.close();
})();
