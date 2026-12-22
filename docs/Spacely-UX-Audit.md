# Spacely Web V3: UX audit

What was wrong in the version 2 preview or came up while building version 3, what was done, and how it was tested. Last checked 22 December 2026.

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

## The 15 journeys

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

**Passed: 15. Failed: 0. Could not be run: 0.**

## Other checks

| Check | How | Result |
|---|---|---|
| Dead buttons | 797 buttons pressed at 1440 px, one of each label on each screen | None without a result |
| Broken links | 216 internal links opened | None broken |
| Widths 1920, 1440, 1366, 1280, 1024, 768, 430, 393, 375, 360, 320 | 101 screens at each, 1,111 in all | No sideways scrolling, no missing or hidden photos |
| Accessibility rules | axe, WCAG 2.0, 2.1 and 2.2, levels A and AA, on the same 1,111 | No violations |
| Errors in the browser console | During all of the above | None |
| Files loaded from other websites | Six main pages of the normal build | None |
| Type check and both builds | `npm run build`, `npm run build:single` | Passed |

All of these ran on the final build.

Automatic accessibility rules find only part of all possible problems. This is not proof that the site meets WCAG 2.2 AA.

## Small things still open

- At 320 px, "Priya Sharma" on the profile page, "Sharma Distributors" in an enquiry and "Poonamallee Storage Hub" on the seeker home are slightly wider than their space.
- At 768 px, the logo link on the login page is 30 px tall and one close button on the seeker home is 24 px. Both are under the 44 px aim, but at or above the 24 px that WCAG 2.2 AA asks for.
- 58 photographs are missing, so 11 of the 12 named properties show one photo. See `Spacely-Image-Prompts.md`.

## Not tested

- Safari and Firefox
- Real phones and tablets
- A screen reader, or people who use one
- Zoom at 200% and 400%
- Usability with real customers or partners
- Deployment on Vercel, because nothing is published without approval
- Security. Login, payments and administrator access are simulated
