# Spacely Web V4

One website for three kinds of people: those looking for commercial space (Spacely), those listing it (Spacely Partner), and the Spacely team (administrator). Designed by Seran K.

This is a front-end prototype. Everything you can see works, but the data is sample data kept in your own browser. There is no server.

## Try it without installing

Open `spacely-web-preview-v4.html` in a browser. It is delivered next to this project, and `npm run build:single` makes it again. The whole site is in that one file.

## Set up the project

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev            # local site while you work
npm run build          # type check, then the site for hosting, in dist/
npm run build:single   # the one-file preview, in dist-single/index.html
npm run preview        # opens the built site
```

React, TypeScript and Vite. Colours and type are in `src/styles/base.css`, with shared parts in `src/styles/v3.css`. The version 4 look is in `src/styles/v4.css`, which loads last.

## What changed in version 4

- A new look for all three roles: a bold search page, photo-first cards, rows that slide, round categories, quick filters and a floating phone menu. The layout ideas come from food and grocery apps. No other brand's logo, picture or wording is used.
- A floor plan that shows real size. Each block is 250 sq. ft.
- Inputs follow the Spacely and Spacely Partner apps: 48 px high, 12 px corners, 16 px side space, a 20 px icon before the value and an orange focus ring.
- Login, sign-up, enquiry, visit, estimate, support, partner setup and new listing forms start empty. Edit forms still show what was saved.

## Demo accounts

All of these are made-up people. The login pages list some of them under **Demo accounts**. Nothing is filled in for you.

| Who | Email | Role |
|---|---|---|
| Priya Sharma | `priya@demo.example` | Seeker |
| Karthik R. | `karthik@demo.example` | Seeker |
| Divya M. | `divya@demo.example` | Seeker |
| Imran K. | `imran@demo.example` | Seeker |
| Arjun K. | `arjun@demo.example` | Seeker and partner |
| Meena R. | `meena@demo.example` | Partner |
| Suresh N. | `suresh@demo.example` | Partner |
| Latha V. | `latha@demo.example` | Partner |
| Nandhini S. | `admin@spacely.example` | Super admin |
| Vikram R. | `reviewer@spacely.example` | Reviewer |
| Support desk | `support@spacely.example` | Support |

- **Password for all:** `Spacely@123`
- **One-time code:** `123456`. Use `000000` to see an expired code.
- **Administrator two-step code:** `246810`
- **Administrator login:** open **Administrator login** at the bottom of the login page or in the footer. The address is `#/admin/login`. It is not part of public sign-up or the role choice.

To see the roles work together, open the site in two tabs of the same browser. Log in as Priya in one and Arjun in the other. Changes in one tab show in the other.

**Reset demo data** in the footer puts everything back.

## What is simulated

| Part | What happens here | What a live service needs |
|---|---|---|
| Login, codes, Google, Facebook, X | Checked in the browser against the demo accounts | A real sign-in service and text or email delivery |
| Payments (₹499 and boosts) | You choose success or failure. No money moves | A payment gateway, invoices and refunds |
| Map | A drawn map of the Chennai area with approximate places | A map provider |
| Administrator roles | The screens hide what a role may not open | Permission checks on a server |
| Messages and notifications | Shared between tabs of one browser | A server with live updates |
| Document checks | Fictional, redacted samples | Secure storage and a review process |

**Administrator access here is not security.** It runs in the browser, so anyone who has the files can get past it. Do not put real data in this prototype.

Passwords, codes, card details and identity documents are never written to browser storage. Photos you add to a listing are made smaller and kept in this browser only.

Prices are concept prices. Spacely takes no commission on rent.

## Put it on GitHub and Vercel

The code is at https://github.com/seran2502/Spacely-webpage. The website itself has not been deployed. When you are ready:

1. In Vercel choose **Add New > Project** and pick the repository. `vercel.json` already sets the build command and the output folder. No environment variables are needed.
2. Choose **Deploy**.

Page addresses use `#`, such as `/#/explore`, so refreshing works on any host.

## Tests

The tests use Playwright, which is not in `package.json` because it downloads a browser:

```bash
npm install --no-save playwright
npx playwright install chromium
npm run test:journeys   # 16 journeys at 1440 and 393 px
npm run test:screens    # 103 screens at 1440 px, with accessibility rules
npm run test:controls   # presses every button and opens every link
```

For other widths: `node tests/screens.cjs --axe --w=1920,768,320`. Results are in `docs/Spacely-UX-Audit.md`.

## Add the missing photos

58 of the 102 assets are not generated yet. `docs/Spacely-Image-Prompts.md` has a prompt, size and exact file name for each. Put a file in `src/assets/images/` under that name and build again. No code change is needed.

## Known limitations

- 58 photographs are missing. Eleven of the 12 named properties have one photo instead of five, and the landing page and category tiles use property photos for now.
- Some existing photos are 800 px wide, smaller than the 1200 px asked for. The site does not make separate image sizes for phones.
- Data stays in one browser. Two people on two devices do not see each other's changes.
- Terms, privacy, refund and guideline pages are drafts and need a legal review.
- Tested in Chromium only. Not tested in Safari or Firefox, on real phones, or with people who use a screen reader.
- The one-file preview is about 2.8 MB because it holds every photo and font. Use the normal build for hosting.
- Page addresses with `#` are not good for search engines. A live site would need normal addresses.
