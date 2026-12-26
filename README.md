# Spacely Web V7

One website for three kinds of people: those looking for commercial space (Spacely), those listing it (Spacely Partner), and the Spacely team (administrator). Designed by Seran K.

This is a front-end prototype. Everything you can see works, but the data is sample data kept in your own browser. There is no server.

## Try it without installing

Open `spacely-web-45-versions.html` in a browser. It is delivered next to this project, and `npm run build:single` makes it again. The whole site is in that one file.

## Set up the project

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev            # local site while you work
npm run build          # type check, then the site for hosting, in dist/
npm run build:single   # the one-file preview, in dist-single/index.html
npm run preview        # opens the built site
```

React, TypeScript and Vite. Colours and type are in `src/styles/base.css`, with shared parts in `src/styles/v3.css`. The design the site opens in, Bento, is in `src/components/bento.tsx` and `src/styles/bento.css`. The first design is in `src/styles/v4.css`. Versions 1 to 20 are in `src/lib/versions.ts` (colours, fonts, corners) and `src/styles/versions.css` (layouts). Versions 21 to 45 are in `src/lib/versions2.ts` and `src/styles/versions2.css`, with their page tops in `src/components/heroes2.tsx` and their menus in `src/components/menus.tsx`.

## 45 versions of the design

The site opens in version 14, Bento. The dark bar at the top switches the whole site, for all three roles, between the first design and 45 versions. The page you are on, your login and anything typed stay as they are, and the browser remembers your choice.

| No. | Version | Look |
|---|---|---|
| 1 | Plain | Minimalist black on white |
| 2 | Ledger | Green rent register with ruled rows |
| 3 | Blueprint | Working drawing in blue and white |
| 4 | Night yard | Dark, with yard-light amber |
| 5 | Kolam | Red oxide floor and white kolam lines |
| 6 | Marina | Sea green, with the map first |
| 7 | Signboard | Painted shop board in yellow, blue and red |
| 8 | Concrete | Raw grey, heavy type and thick lines |
| 9 | Magazine | Printed page in plum, with a cover photo |
| 10 | Soft | Raised and pressed shapes in cool grey |
| 11 | Glass | Clear panels over photos and morning blue |
| 12 | Swiss | Red poster, strict grid and very large type |
| 13 | Midnight | Quiet navy with ice blue |
| 14 | Bento (was Tiles) | One grid of tiles on every page, olive and sky. The site opens in this one |
| 15 | Lemon | Lemon and slate, close to the newest app look |
| 16 | Manifest | Cardboard and white shipping labels |
| 17 | Desktop | Old computer windows on teal |
| 18 | Garden | Deep green, marigold and big curves |
| 19 | Aubergine | Dark purple-brown, thin capitals, tall photos |
| 20 | Pop | Pink and cobalt with thick outlines |
| 21 | Material | Material Design: tonal surfaces, a filtered list and a bottom bar |
| 22 | Flat | Flat design: solid colour, no shadows, shelves like an online shop |
| 23 | Clay | Claymorphism: soft puffy shapes and a carousel, like a food app |
| 24 | Instrument | Skeuomorphism: leather, brass and a dial you turn, like a car dashboard |
| 25 | Guide | Futuristic: thin silver interface that asks questions, like an assistant |
| 26 | Street | Illustrated: a drawn street where each building is a type of space |
| 27 | Bazaar | Maximalist: a crowded wall of photos, pattern and loud colour |
| 28 | Rocket | Retro-futuristic: a 1960s travel poster in teal and orange |
| 29 | Bauhaus | Bauhaus: circle, square and triangle in red, blue and yellow |
| 30 | Memphis | Memphis: squiggles and clashing pastels, with spaces as posts in a feed |
| 31 | Dusk | Gradient: evening sky colours and a rent calculator, like a finance app |
| 32 | One ink | Monochromatic: one violet in every shade, in columns like a bank statement |
| 33 | Blocks | 3D: a yard of blocks you can turn, each as tall as its floor area |
| 34 | Liquid glass | Liquid glass: clear lenses over a photo, laid out like a message thread |
| 35 | Depth | Spatial: map, search and photo float as separate windows |
| 36 | Immersive | Immersive: one photo fills the screen, like a film service |
| 37 | Motion | Motion: a moving reel and swipe between pages, like a fitness app |
| 38 | Front page | Typography: a newspaper front page in condensed capitals and columns |
| 39 | Modules | Modular: move, hide and bring back blocks, like a work tool |
| 40 | Corporate | Corporate: navy, plain facts and a side menu, like a company site |
| 41 | Playful | Playful: round, bright and three quick questions, like a booking app |
| 42 | Quest | Gamified: four steps with progress and chunky buttons, like a game |
| 43 | Neon grid | Cyberpunk: black, warning yellow and cut corners, with switches like a smart home |
| 44 | Data room | Data-driven: charts first, fixed-width numbers, like an analytics tool |
| 45 | Plain words | Human-centred: big readable text and full sentences, like a health service |

### Where each style, layout and menu type is

| UI style | Version | UI style | Version |
|---|---|---|---|
| Minimalist | 1 | Gradient | 31 |
| Material Design | 21 | Monochromatic | 32 |
| Flat | 22 | Dark mode | 4, 13 |
| Neumorphism | 10 | Light mode | 1, 6 |
| Glassmorphism | 11 | Soft UI | 10 |
| Brutalism | 8 | 3D | 33 |
| Neo-Brutalism | 20 | Liquid Glass | 34 |
| Bento | 14 | Spatial | 35 |
| Claymorphism | 23 | Immersive | 36 |
| Skeuomorphism | 24 | Motion-driven | 37 |
| Futuristic | 25 | Typography-driven | 38 |
| Illustration-driven | 26 | Card-based | 3, 14 |
| Editorial | 9 | Modular | 39 |
| Maximalist | 27 | Corporate | 40 |
| Retro | 17 | Luxury | 19 |
| Retro-Futuristic | 28 | Playful | 41 |
| Swiss Style | 12 | Gamified | 42 |
| Bauhaus | 29 | Cyberpunk | 43 |
| Memphis | 30 | Data-driven | 44 |
| Organic | 18 | Human-centered | 45 |

| Layout | Version | Layout | Version |
|---|---|---|---|
| Card-based | 3, 14 | Split-view | 35 |
| Grid-based | 22 | Full-screen | 36 |
| List-based | 2, 21 | Map-based | 6, 13 |
| Feed-based | 30 | Conversational | 25, 34 |
| Bento grid | 14, 17 | Carousel | 23, 37 |
| Dashboard | 44 | Wizard-based | 41 |
| Masonry | 27 | Single-column | 26, 30 |
| Asymmetric | 29 | Multi-column | 32, 38 |

| Navigation | Version | Navigation | Version |
|---|---|---|---|
| Bottom | 21, 28 | Gesture-based | 37 |
| Floating | 23, 34, 41 | Hierarchical | 24, 33 |
| Top | 25, 27, 31, 38 | Hub-and-spoke | 26, 42 |
| Tab | 22, 30, 32, 44 | Full-screen | 29, 36 |
| Drawer | 39, 40, 43 | Contextual | 35, 45 |

Every version is still the same commercial space marketplace. Each of 21 to 45 borrows one pattern from another kind of product:

| Product type | Version | Product type | Version | Product type | Version |
|---|---|---|---|---|---|
| Productivity | 21 | Fintech | 31 | SaaS | 39 |
| E-commerce | 22 | Banking | 32 | Enterprise | 40 |
| Food delivery | 23 | Logistics | 33 | Booking | 41 |
| Automotive | 24 | Messaging | 34 | Gaming | 42 |
| AI assistant | 25 | Real estate | 35 | Smart home | 43 |
| Educational | 26 | Entertainment | 36 | Analytics | 44 |
| Marketplace | 27 | Fitness | 37 | Healthcare | 45 |
| Travel | 28 | News and media | 38 | | |
| Portfolio | 29 | | | | |
| Social media | 30 | | | | |

The space guide in 25 and 34 is a set of fixed questions answered from the sample listings. It is not a live AI.

- `?v=7` in the address opens version 7. Put it before the `#`, such as `/?v=7#/explore`.
- `?bar=0` hides the version bar, for screenshots or a presentation: `/?v=7&bar=0#/`.
- `?v=0` opens the first design.
- **To open the site in another version:** change `DEFAULT` in `src/lib/versions.ts` to its number. A browser that already chose a version keeps it.
- **To keep one version only:** set `DEFAULT` as above, and remove `<VersionBar />` from `src/components/shells.tsx`.
- `node tools/versions-png.cjs --out=folder` saves 16 PNG screens of every version, one folder each. Run `npm run build:single` first.
- The fonts are free to use under the SIL Open Font License. See `src/assets/fonts/OFL.txt`.

## What Bento has

- The landing page, seeker home, partner overview and administrator overview are each one grid of tiles, 12 columns on a computer, 6 to 12 on a tablet and one or two tiles across on a phone.
- Big tiles hold what matters most to that person: search for visitors and seekers, enquiries and views for partners, waiting decisions for the administrator.
- Search results, the space page, partner listings and the footer use the same tiles. Forms, logins and tables keep their layout and take the Bento colours and corners.
- Everything from the first design still works: the features below are the same in every version.

## What the first design has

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
npm run test:versions   # the version switch at 1440 and 393 px
npm run test:tops       # the page tops and menus of versions 21 to 45
npm run test:controls   # presses every button and opens every link
```

To test one version, add `--base="file:///full/path/dist-single/index.html?v=7&bar=0"`. For other widths: `node tests/screens.cjs --axe --w=1920,768,320`. Results are in `docs/Spacely-UX-Audit.md`.

## Add the missing photos

58 of the 102 assets are not generated yet. `docs/Spacely-Image-Prompts.md` has a prompt, size and exact file name for each. Put a file in `src/assets/images/` under that name and build again. No code change is needed.

## Known limitations

- 58 photographs are missing. Eleven of the 12 named properties have one photo instead of five, and the landing page and category tiles use property photos for now.
- Some existing photos are 800 px wide, smaller than the 1200 px asked for. The site does not make separate image sizes for phones.
- Data stays in one browser. Two people on two devices do not see each other's changes.
- Terms, privacy, refund and guideline pages are drafts and need a legal review.
- Tested in Chromium only. Not tested in Safari or Firefox, on real phones, or with people who use a screen reader.
- The one-file preview is about 5 MB because it holds every photo and font. Use the normal build for hosting.
- Page addresses with `#` are not good for search engines. A live site would need normal addresses.
