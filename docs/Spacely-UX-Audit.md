# Spacely Web V7: UX audit

What was wrong in the version 2 preview or came up while building version 3, what was done, and how it was tested. Last checked 25 December 2026.

**Status words:** *Tested* means a script or a check on screen covered the fix. *Not tested* means no check was made.

## Problems in version 2

| Problem | Solution | Status |
|---|---|---|
| Every property opened Ambattur Warehouse | Each of the 15 sample spaces has its own page, facts, owner and photos | Tested, journeys 1 and 4 |
| Search needed the exact name. "Oragadam shed" found nothing | Search matches any word, across name, type and area. Close matches come first | Tested, journey 13 |
| Buttons said "not in the first preview yet" and links went to `#soon` | All removed. Every button does something | Tested, all controls pressed |
| Only one row opened in partner and administrator tables | Every row opens its own record | Tested, links and screens |
| No login, sign up, code or password screens | Full set added, with errors, busy and done states | Tested, journeys 2 and 11 |
| No way to act after browsing as a guest | Saving, enquiring or booking asks you to log in, then finishes what you started | Tested, journey 1 |
| The three roles had separate, fixed data | One shared set of data. A change by one role shows for the others and sends a notification | Tested, journeys 5, 7, 8 and 9 |
| Nothing was kept after a refresh | Sample data, drafts, saved spaces and login are kept | Tested, journey 15 |
| Filters and place in the list were lost after opening a space | They are kept in the address and the list returns to the same place | Tested, journey 15 |
| Adding a space was a picture, not a form | Eight working steps with drafts, checks, photo upload and review | Tested, journey 6 |
| Verification and boosts had no payment steps | Simulated payment with success, failure and retry | Tested, journeys 9 and 10. The failed payment and retry path passed a separate check |

## Changes in version 4

| Request | What was done | Status |
|---|---|---|
| A look in the direction of Swiggy, Zomato and Zepto, with a futuristic feel | New layouts for all three roles, and a floor plan that shows real size | Tested, all screens |
| Leave input fields and logins empty | Every create form starts empty. Demo logins are plain text and no longer fill the fields. Partner setup shows the saved name and contact details and does not ask for them again | Tested, journeys 1, 2, 5, 6 and 11 |
| Inputs like the mobile apps | Same height, corners, spacing, icons, focus and error style as the app code | Compared with the app style sheet |

## Problems found and fixed while testing version 3

On the first run, 7 of the 15 journeys failed. Three came from real faults in the site: the Add space draft, logging out, and search order. The others were faults in the test scripts.

| Problem | Solution | Status |
|---|---|---|
| Add space closed itself after the first automatic save | The form keeps its place while it saves | Tested |
| Logging out sent people to the login page | It now goes to the landing page, and other open tabs log out too | Tested |
| "parking omr" listed an office first | Name, type and area matches rank first | Tested |
| Property gallery was blank on wide screens | Sizes fixed | Tested |
| Price pins on the map covered each other | Pins move to the nearest free spot | Tested at 11 widths |
| The partner header pushed the notification bell off a phone screen | Shorter button on phones | Tested |
| Headers were too wide at 768 px | Search shrinks and less important buttons move to the menu | Tested |
| Compare table had no row names on phones | Each cell shows its label | Tested |
| Figures and card labels were cut on phones | Two columns, and text wraps | Tested |
| Search suggestions ran off the side of a phone | Full width under the search box | Tested |
| Messages covered the compare bar | They sit above it | Tested |
| Searching with an empty box did nothing | The cursor moves into the box | Tested |
| Small touch areas | At least 44 px for buttons on phones and tablets, with the exceptions below | Tested |
| Spoken button names did not match the visible words | Names now start with the visible words | Tested |
| A 30-day revenue chart had too many stops for a keyboard | The chart is one picture, with "Show as table" | Tested |
| The landing page photo could stay hidden behind its grey loading placeholder. The first image check missed this, because the file itself had loaded | The loading state now follows the photo itself, and the screen test looks for hidden photos | Tested on a fresh load at 11 widths |
| Profile photos of two partners and the administrators would not appear when added later | They are found by file name | Tested with stand-in pictures in a copy of the project |

## Changes after the first delivery

| Request | Solution | Status |
|---|---|---|
| Login should look like the Spacely and Spacely Partner apps | Login and sign up use the apps' logo, words, welcome pictures, field icons and button order, with a switch between Spacely and Spacely Partner | Tested, journey 16 |
| X login was missing | Google, Facebook and X, all simulated | Tested, journey 16 |
| The administrator login was hard to find | Linked at the bottom of the login page, in the footer and in the phone menu. Still not in sign-up or the role choice | Tested, journey 16 opens every section |

## The 16 journeys

Journeys 1 to 15 come from the brief. Journey 16 was added for the login changes.

Run in Chromium on the final build at 1440 and 393 px, on the one-file preview. Also run at 1440 px on the normal build through a local web server.

| # | Journey | 1440 | 393 | Normal build |
|---|---|---|---|---|
| 1 | Guest, search, property, login, send enquiry | Passed | Passed | Passed |
| 2 | Sign up, OTP, role, seeker onboarding, home | Passed | Passed | Passed |
| 3 | Save, saved page, remove, undo | Passed | Passed | Passed |
| 4 | Compare, open details | Passed | Passed | Passed |
| 5 | Schedule visit, partner confirms, seeker is told | Passed | Passed | Passed |
| 6 | Partner sign up, add property, save draft, resume, submit | Passed | Passed | Passed |
| 7 | Admin review, approve, live in Explore | Passed | Passed | Passed |
| 8 | Admin rejects, partner edits and sends again | Passed | Passed | Passed |
| 9 | Verification, payment, admin approval, Verified badge | Passed | Passed | Passed |
| 10 | Boost, payment, active promotion | Passed | Passed | Passed |
| 11 | Forgot password, OTP, reset, login | Passed | Passed | Passed |
| 12 | Switch Seeker and Partner without losing data | Passed | Passed | Passed |
| 13 | Search, filters, sorting, clear all | Passed | Passed | Passed |
| 14 | Phone layout and keyboard use | Passed | Passed | Passed |
| 15 | Refresh, back, forward, logout, session | Passed | Passed | Passed |
| 16 | Spacely and Spacely Partner login, X login, administrator login and every panel section | Passed | Passed | Passed |

**Passed: 16. Failed: 0. Could not be run: 0.**

## Other checks

| Check | How | Result |
|---|---|---|
| Dead buttons | 846 buttons pressed at 1440 px, one of each label on each screen | None dead. One row arrow could not be pressed because its row was already at the start |
| Broken links | 219 internal links opened | None broken |
| Widths 1920, 1440, 1366, 1280, 1100, 1024, 820, 768, 430, 393, 375, 360, 320 | 103 screens at each, 1,339 in all | No sideways scrolling, no missing or hidden photos |
| Accessibility rules | axe, WCAG 2.0, 2.1 and 2.2, levels A and AA, on the same 1,339 | No violations |
| Errors in the browser console | During all of the above | None |
| Files loaded from other websites | Six main pages of the normal build | None |
| Type check and both builds | `npm run build`, `npm run build:single` | Passed |

The journeys and the button check ran on the final build. The 1366 and 1280 px screens ran just before a last change that only affects widths up to 1100 px. The normal build also passed all 16 journeys over http at 1440 px.

Automatic accessibility rules find only part of all possible problems. This is not proof that the site meets WCAG 2.2 AA.

## Small things still open

- At 320 px, "Priya Sharma" on the profile page and "Sharma Distributors" in an enquiry are slightly wider than their space.
- The rent on each photo is checked by eye. The accessibility tool cannot measure text over a photo.
- 58 photographs are missing, so 11 of the 12 named properties show one photo. See `Spacely-Image-Prompts.md`.

## Not tested

- Safari and Firefox
- Real phones and tablets
- A screen reader, or people who use one
- Zoom at 200% and 400%
- Usability with real customers or partners
- Deployment on Vercel, because nothing is published without approval
- Security. Login, payments and administrator access are simulated

## The 20 versions, 24 December 2026

The results above are for the current design before the version switch was added. These were run after it.

| Check | How | Result |
|---|---|---|
| Version switch | 11 checks at 1440 and 393 px: page, typed text and login stay, choice survives a refresh, keyboard close, every version differs | Passed |
| Current design unchanged | Six pages compared with the V4 preview, at 1440 and 393 px | Same layout. Some lines and labels differ by a shade too small to see |
| Journeys, current design | All 16, at 1440 and 393 px | Passed |
| Journeys, versions 7 and 13 at 1440 px, 6 and 17 at 393 px | All 16 in each | Passed |
| Accessibility rules | axe, levels A and AA, on 103 screens in each of the 20 versions, at 1440 and 393 px | No violations |
| Sideways scrolling, missing photos, console errors | The same screens, and also at 768 and 360 px | None |

Not tested for each version: every journey, every button, and the other widths. Safari, Firefox, real phones and screen readers are still not tested.

## Versions 21 to 45, 25 December 2026

| Check | How | Result |
|---|---|---|
| Version switch | The same 11 checks, now over all 46 designs, at 1440 and 393 px | Passed |
| New page tops and menus | `tests/tops.cjs` uses each control at the top of the landing page and each menu type, at 1440 and 393 px | Passed |
| Journeys | All 16 in versions 21, 29, 35 and 40 at 1440 px, 23 and 45 at 393 px, and the current design at both | Two failed on the first run and passed when run again, see below. The rest passed |
| Accessibility rules | axe, levels A and AA, on 103 screens in each of 21 to 45, at 1440 and 393 px | No violations, after one false report, see below |
| Sideways scrolling | Seven main pages of 21 to 45 at 1200, 1024, 768 and 360 px, and all 103 screens at 1440 and 393 px | None |
| Versions 1 to 20 | 320 saved screens compared with the earlier ones, and axe on 103 screens each at 1440 px | One changed text size in Tiles and Desktop, put back. Otherwise only dates differ |

- **Journey 4, version 35:** the Compare button was hidden in the list beside the map. Fixed.
- **Journey 8, version 23:** a wait ran out once, with several tests running together. It passed when run again. No fault was found.
- **Accessibility, version 34 at 1440 px:** the rent labels on the seeker home page were reported because their photos had not loaded yet. Checked again with the photos loaded: no violations.

Not tested for each version: every journey, every button and the other widths. Safari, Firefox, real phones and screen readers are still not tested.

## Bento, the design the site opens in, 26 December 2026

"Current design" in the sections above means the first design, now at `?v=0`.

| Check | How | Result |
|---|---|---|
| Journeys | All 16 in Bento at 1440 and 393 px, and in the first design at 1440 px | Passed |
| Version switch | `tests/versions.cjs` at 1440 and 393 px, changed to expect Bento first | Passed |
| Accessibility rules | axe, levels A and AA, on 103 screens at 1440, 1200, 900, 768, 393 and 360 px | No violations |
| Sideways scrolling, missing photos, console errors | The same screens | None |
| Buttons and links | 1,092 buttons pressed and 250 links opened at 1440 px | No broken links. Three buttons on the partner overview were reported, see below |
| Other versions unchanged | Position, size and colour of every element on seven pages, in the first design and versions 4, 7, 13, 17, 21, 26, 34, 39 and 45, at 1440 and 393 px, compared with the last commit | No differences |

- **Reported buttons:** the phone menu button, which is hidden at 1440 px, and two chart bars. In a separate check the first bar showed its value when pressed.

Not tested: Safari, Firefox, real phones and screen readers.
