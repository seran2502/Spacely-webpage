// Opens every screen for every role and reports overflow, clipped text, small touch targets, console errors, missing images and (optional) axe violations.
// node tests/screens.cjs --w=1440,393 [--shot=dir] [--axe] [--only=text] [--base=url]
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const fs = require('fs'), path = require('path');
const arg = Object.fromEntries(process.argv.slice(2).map((a) => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const base = arg.base || 'file://' + path.resolve(__dirname, '../dist-single/index.html');
const H = (w) => (w >= 1000 ? 900 : w > 700 ? 1024 : w === 320 ? 568 : w <= 375 ? 720 : 852);
const pick = (db) => {
  const mt = db.threads.find((t) => t.seeker === 'priya')?.id, pt = db.threads.find((t) => t.owner === 'arjun')?.id;
  const guest = ['/', '/explore', '/explore?view=map', '/explore?q=zzzz', '/property/ambattur-warehouse', '/property/perungudi-office', '/property/nothing', '/compare', '/for-partners', '/how-it-works', '/pricing', '/faq', '/help', '/support', '/support/new', '/report', '/cookies', '/about', '/terms', '/privacy', '/refunds', '/listing-guidelines', '/verification-guidelines', '/account-deletion', '/nope', '/login', '/login?for=partner', '/signup?for=partner', '/login/otp', '/signup', '/forgot', '/admin/login', '/admin/forgot'];
  const seeker = ['/home', '/explore', '/property/oragadam-industrial-shed', '/compare', '/saved', '/activity?tab=enquiries', '/activity?tab=visits', `/activity?tab=visits&id=${db.visits.find((x) => x.seeker === 'priya' && x.status === 'New time suggested').id}`, `/activity?tab=enquiries&id=${db.enquiries.find((x) => x.seeker === 'priya').id}`, '/messages', `/messages/${mt}`, '/notifications', '/account', '/account/profile', '/role', '/onboarding/seeker'];
  const partner = ['/partner', '/partner/listings', ...[1, 2, 3, 4, 5, 6, 7, 8].map((s) => `/partner/add/draft-${s}`), '/partner/add', '/partner/preview/ambattur-warehouse', '/partner/enquiries', `/partner/enquiries?id=${db.enquiries.find((x) => x.owner === 'arjun').id}`, '/partner/visits', `/partner/visits?id=${db.visits.find((x) => x.owner === 'arjun').id}`, '/partner/messages', `/partner/messages/${pt}`, '/partner/promotions', '/partner/boost', '/partner/boost/porur-business-office', '/partner/verification', '/partner/verify', '/partner/notifications', '/partner/account', '/partner/account/profile', '/partner/account?tab=payments', '/onboarding/partner'];
  const admin = ['', '/listings', `/listings/${db.listings.find((l) => l.status === 'Under review').id}`, '/listings/ambattur-warehouse', '/verification', `/verification/${db.verifs[0].id}`, '/seekers', '/seekers/priya', '/partners', '/partners/arjun', '/enquiries', `/enquiries/${db.enquiries[0].id}`, '/visits', `/visits/${db.visits[0].id}`, '/reports', `/reports/${db.reports[0].id}`, '/promotions', `/promotions/${db.promos[0].id}`, '/payments', `/payments/${db.payments[0].id}`, '/revenue', '/support', `/support/${db.tickets[0].id}`, '/audit', '/settings', '/notifications'].map((x) => '/admin' + x);
  return { guest, seeker, partner, admin };
};
(async () => {
  const b = await chromium.launch(); let n = 0, bad = 0;
  const axe = arg.axe && fs.readFileSync(process.env.AXE || require.resolve('axe-core/axe.min.js'), 'utf8');
  for (const w of String(arg.w || '1440,393').split(',').map(Number)) {
    const seen = new Set();
    for (const role of ['guest', 'seeker', 'partner', 'admin']) {
      const c = await b.newContext({ viewport: { width: w, height: H(w) }, deviceScaleFactor: 1, reducedMotion: 'reduce', hasTouch: w < 800 });
      const p = await c.newPage(); let errs = [];
      p.on('pageerror', (e) => errs.push('ERR ' + e.message.slice(0, 200))); p.on('console', (m) => m.type() === 'error' && errs.push('CON ' + m.text().slice(0, 200)));
      if (role === 'guest') { await p.goto(base + '#/'); await p.waitForTimeout(500); if (await p.locator('.bgp.sk').count()) { bad++; console.log(`${w} first load\n  HIDDEN landing photo`); } }
      await p.goto(base + '#/faq');
      const db = await p.evaluate(async () => { [...document.querySelectorAll('button')]; return JSON.parse(localStorage.getItem('spacely-web-demo-v3') || 'null'); }) || (await (async () => { await p.evaluate(() => { location.hash = '#/property/guindy-commercial-space'; }); await p.waitForTimeout(400); return p.evaluate(() => JSON.parse(localStorage.getItem('spacely-web-demo-v3'))); })());
      if (role === 'partner') { const d = db.listings.find((l) => l.owner === 'arjun' && l.status === 'Draft'); [1, 2, 3, 4, 5, 6, 7, 8].forEach((s) => db.listings.push({ ...d, id: `draft-${s}`, step: s })); }
      if (role !== 'guest') db.compare = ['ambattur-warehouse', 'red-hills-storage', 'madhavaram-warehouse-bay'];
      await p.evaluate(([role, db]) => { localStorage.setItem('spacely-web-demo-v3', JSON.stringify(db)); if (role === 'seeker') sessionStorage.setItem('spacely-web-session', JSON.stringify({ user: 'priya', mode: 'seeker' })); if (role === 'partner') sessionStorage.setItem('spacely-web-session', JSON.stringify({ user: 'arjun', mode: 'partner' })); if (role === 'admin') sessionStorage.setItem('spacely-web-admin', JSON.stringify({ id: db.admins[0].id, seen: Date.now() })); }, [role, db]);
      const list = pick(db)[role]; let i = 0;
      await p.reload();
      if (axe) await p.evaluate(axe);
      for (const r of list) {
        i++; if (arg.only && !(role + r).includes(arg.only)) continue;
        errs = []; n++;
        await p.setViewportSize({ width: w, height: H(w) });
        await p.evaluate((h) => { location.hash = '#' + h; }, r); await p.waitForTimeout(role === 'guest' && r.startsWith('/explore') ? 750 : 260);
        const o = await p.evaluate(() => {
          const W = innerWidth, out = []; const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
          const scr = (e) => { for (let q = e.parentElement; q; q = q.parentElement) { const s = getComputedStyle(q); if (/(auto|scroll|hidden|clip)/.test(s.overflowX) && q !== document.body && q !== document.documentElement) return true; } return false; };
          document.querySelectorAll('#root *').forEach((e) => {
            if (e.closest('.sr,.skip,svg')) return; const r = e.getBoundingClientRect(); if (!vis(e)) return;
            if (r.right > W + 1 && !scr(e)) out.push(`OVER ${e.tagName}.${e.className} ${Math.round(r.right)} ${(e.textContent || '').slice(0, 30)}`);
            const s = getComputedStyle(e);
            if (e.children.length === 0 && e.textContent.trim() && s.display !== 'inline' && e.scrollWidth > e.clientWidth + 2 && !/ell/.test(e.className) && s.textOverflow !== 'ellipsis') out.push(`CLIP ${e.tagName}.${e.className} ${e.textContent.slice(0, 40)}`);
            if (/^(BUTTON|H1|H2|H3|TD|TH|DD)$/.test(e.tagName) && e.children.length && s.display !== 'inline' && e.scrollWidth > e.clientWidth + 3 && s.overflow !== 'visible' && !/heart/.test(e.className)) out.push(`CLIP2 ${e.tagName}.${e.className} ${e.textContent.slice(0, 40)}`);
            if (e.tagName === 'A' && (!e.getAttribute('href') || e.getAttribute('href') === '#')) out.push('DEADLINK ' + e.textContent);
          });
          if (W < 800) document.querySelectorAll('#root button,#root a,#root select,#root input:not([type=checkbox]):not([type=radio]):not([type=file])').forEach((e) => { if (!vis(e) || e.closest('.sr,.skip,.map,p,.crumb,.ft .bt,li.bul')) return; const r = e.getBoundingClientRect(); if (getComputedStyle(e).display === 'inline') return; const af = getComputedStyle(e, '::after'); if ((r.height < 40 || r.width < 24) && af.position !== 'absolute') out.push(`SMALL ${e.tagName}.${e.className} ${Math.round(r.width)}x${Math.round(r.height)} ${(e.textContent || e.getAttribute('aria-label') || '').slice(0, 24)}`); });
          document.querySelectorAll('img').forEach((m) => { if (m.complete && !m.naturalWidth && vis(m)) out.push('IMG ' + (m.alt || m.src.slice(0, 60))); });
          document.querySelectorAll('.pic.sk img').forEach((m) => { if (m.complete && m.naturalWidth) out.push('HIDDEN ' + (m.alt || 'photo') + ' ' + m.parentElement.className); });
          return { sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, h1: document.querySelectorAll('h1').length, out: [...new Set(out)].slice(0, 9) };
        });
        if (o.sw > w) o.out.unshift('PAGE SCROLLS SIDEWAYS ' + o.sw); if (o.h1 !== 1) o.out.push('H1 COUNT ' + o.h1);
        if (axe) { const v = await p.evaluate(async () => { const r = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }); return r.violations.map((x) => `AXE ${x.id} (${x.nodes.length}) ${x.nodes[0].target.join(' ')} ${(x.nodes[0].any[0]?.message || '').slice(0, 140)}`); }); o.out.push(...v); }
        const all = [...errs, ...o.out].filter((x) => { const k = x.replace(/\d+/g, ''); if (seen.has(k) && !arg.all) return false; seen.add(k); return true; });
        if (all.length) { bad++; console.log(`${w} ${role} ${r}\n  ` + all.join('\n  ')); }
        if (arg.shot) { fs.mkdirSync(arg.shot, { recursive: true }); await p.setViewportSize({ width: w, height: Math.min(4200, Math.max(H(w), o.h)) }); await p.waitForTimeout(90); await p.screenshot({ path: `${arg.shot}/${role}-${String(i).padStart(2, '0')}-${w}.png` }); }
      }
      await c.close();
    }
  }
  console.log(`${n} screens opened, ${bad} with new findings`); await b.close();
})();
