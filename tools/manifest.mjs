// Writes docs/Spacely-Image-Prompts.md. Run again after you add photos: node tools/manifest.mjs
import fs from 'node:fs';
import path from 'node:path';
import { list, props } from './prompts.mjs';
const root = 'src/assets/images/';
const size = (f) => { // width and height from a WebP header
  const b = fs.readFileSync(f), t = b.toString('ascii', 12, 16);
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
};
const state = (x) => { const f = root + x.file; if (!fs.existsSync(f)) return { ok: false, t: 'NOT GENERATED' }; const [w, h] = size(f); return { ok: true, t: `Ready (${w} × ${h} px${w < x.w ? ', smaller than asked' : ''})` }; };
const art = [
  ['auth-login', 'Log in to continue window, for guests', 'Person using a commercial property platform on a laptop'], ['auth-signup', 'Create account page', 'Person creating a new account'], ['auth-otp', 'Code verification pages', 'Phone with a secure code'], ['auth-reset', 'Forgot password and new password pages', 'Secure lock and account recovery'],
  ['role-seeker', 'Spacely login, and role choice', 'Person searching for spaces on a map. Reused from the Spacely app'], ['role-partner', 'Spacely Partner login, role choice, For partners and the landing page', 'Two people shaking hands in front of a warehouse. Reused from the Spacely Partner app'],
  ['no-saved', 'Saved spaces, empty', 'No saved spaces'], ['no-results', 'Explore, help search and admin lists, nothing found', 'No search results'], ['no-enquiries', 'Enquiries, empty', 'No enquiries'], ['no-visits', 'Visits, empty', 'No visits'], ['no-messages', 'Messages, empty', 'No messages'], ['no-notifications', 'Notifications, empty', 'No notifications'], ['no-listings', 'My listings, empty', 'No listings'], ['no-promotions', 'Promotions, empty', 'No boosts'], ['no-payments', 'Payment history, empty', 'No payments'], ['offline', 'No internet connection', 'No connection'],
  ['done-account', 'Account created and password changed', 'Account created'], ['done-enquiry', 'Enquiry sent and ticket sent', 'Enquiry sent'], ['done-visit', 'Visit requested', 'Visit booked'], ['done-listing', 'Listing sent for review', 'Listing sent'], ['done-payment', 'Payment successful', 'Payment successful'], ['done-failed', 'Payment failed', 'Payment failed'],
];
const have = list.filter((x) => state(x).ok).length, drawn = art.filter(([f]) => fs.existsSync(`${root}illustrations/${f}.svg`)).length;
const count = (p) => { const a = list.filter((x) => x.file.startsWith(p)); return [a.length, a.filter((x) => state(x).ok).length]; };
const out = [];
const w = (...s) => out.push(...s);
w('# Spacely image prompts', '', `**${have + drawn} of ${list.length + art.length} assets are ready. ${list.length - have} photographs are not generated yet.** The image tool ran out of its monthly allowance after two pictures, and those two could not be downloaded from where this project was built, so they are counted as not generated.`, '',
  '| Group | Asked | Ready | Not generated |', '|---|---:|---:|---:|');
for (const [n, p] of [['Landing page hero', 'hero/'], ['Category photos', 'categories/'], ['Property photos', 'properties/'], ['Profile photos', 'profiles/'], ['Marketing photos', 'marketing/']]) { const [a, b] = count(p); w(`| ${n} | ${a} | ${b} | ${a - b} |`); }
w(`| Sign-in illustrations | 4 | 4 | 0 |`, `| Role illustrations | 2 | 2 | 0 |`, `| Empty-state illustrations | 10 | 10 | 0 |`, `| Success and error illustrations | 6 | 6 | 0 |`, `| **Total** | **${list.length + art.length}** | **${have + drawn}** | **${list.length - have}** |`, '',
  '## What the site shows until the photos are made', '', '- **Hero:** the loading area photo of Ambattur Warehouse.', '- **Categories:** a photo of one property in that category.', '- **Properties:** every property has at least one photo of its own. Only Ambattur Warehouse has all five. The gallery shows the photos that exist and never repeats one to fill a gap.', '- **Profiles:** initials.', '- **Marketing:** an existing loading dock photo and the partner illustration. The agreement photo has no stand-in, so its place on How it works stays empty.', '',
  '## How to add a photo', '', '1. Generate it with the prompt below. Where a reference is named, give the tool that photo too, so all five look like the same building.', '2. Save it as WebP at the size shown, with the exact file name.', '3. Put it in `src/assets/images/`, in the folder shown.', '4. Run `npm run build`. The site finds the file by its name. No code change is needed.', '5. Run `node tools/manifest.mjs` to bring this list up to date.', '',
  'If you opened the site before adding the photos of Meena or Latha, use **Reset demo data** in the footer once.', '');
const entry = (x) => { const s = state(x); w(`### \`${x.file}\``, '', `- **Status:** ${s.t}`, `- **Size:** ${x.w} × ${x.h} px, WebP`, `- **Shown on:** ${x.where}`, ...(x.ref ? [`- **Reference:** \`${x.ref}\``] : []), '', '```text', x.prompt, '```', ''); };
const group = (h, p) => { w(`## ${h}`, ''); list.filter((x) => x.file.startsWith(p)).forEach(entry); };
group('Landing page hero', 'hero/'); group('Property categories', 'categories/');
for (const [id, name] of props) group(name, `properties/${id}/`);
group('Profile photos', 'profiles/'); group('Marketing photos', 'marketing/');
w('## Illustrations', '', 'All drawn as SVG in the Spacely colours, with a transparent background. The drawing code is in `tools/illustrations.mjs`, so they need no prompt.', '', '| File | Status | Shown on | Picture |', '|---|---|---|---|');
for (const [f, where, d] of art) w(`| \`illustrations/${f}.svg\` | ${fs.existsSync(`${root}illustrations/${f}.svg`) ? 'Ready' : 'NOT GENERATED'} | ${where} | ${d} |`);
w('', '## Extra files, not part of the 102', '', '- `illustrations/denied.svg`: page without permission in the administrator area.', '- `marketing/loading-dock.webp`: stand-in on the landing page.', '- One photo each for `avadi-industrial-shed`, `padi-storage-unit` and `madhavaram-truck-parking`, three more sample listings.', '- `brand/logo.svg` and the Google, Facebook and X logos.', '');
fs.writeFileSync('docs/Spacely-Image-Prompts.md', out.join('\n'));
console.log(`${have + drawn} of ${list.length + art.length} ready`);
