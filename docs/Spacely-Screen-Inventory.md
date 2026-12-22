# Spacely Web V3: screen inventory

Addresses come after `#`, for example `index.html#/explore`. "Opened" in testing means the 103 screen variants used in the width check, which include the most used states below.

## Public pages, no login

| Screen | Address | States and actions |
|---|---|---|
| Landing | `/` | Category and place search with suggestions, featured and recent spaces, popular places, partner section, prices, questions |
| Explore, list | `/explore` | Filters, applied filter chips, sort, result count, load more, no results, filter sheet on phones |
| Explore, map | `/explore?view=map` | Price pins, chosen space card, location refused |
| Property details | `/property/:id` | Gallery, full-screen viewer, estimate, owner, map, similar, recently viewed, save, share, compare, report. Also unavailable, paused and removed |
| Compare | `/compare` | Up to three spaces, remove, replace, empty |
| For partners | `/for-partners` | How listing works, prices, questions |
| How it works | `/how-it-works` | Both sides, advice before agreeing |
| Pricing | `/pricing` | Free, Verified, Boost plans |
| Questions | `/faq` | Grouped answers |
| Help centre | `/help` | Search, topics, nothing found |
| Contact support | `/support` | Ways to get help, my tickets |
| New ticket | `/support/new` | Form, errors, sent |
| Report a problem | `/report` | Form, errors, sent |
| Cookie preferences | `/cookies` | Choices saved (draft text) |
| About | `/about` | |
| Terms, privacy, refunds | `/terms` `/privacy` `/refunds` | Draft, marked for legal review |
| Listing and verification guidelines | `/listing-guidelines` `/verification-guidelines` | Draft, marked for review |
| Account deletion | `/account-deletion` | Draft, marked for review |
| Page not found, server error | any unknown address | Way back to the site |

## Login and first steps

| Screen | Address | States and actions |
|---|---|---|
| Log in | `/login` `/login?for=partner` | Spacely and Spacely Partner, field errors, wrong details, busy, suspended account, simulated Google, Facebook and X, remember me |
| Log in with a code | `/login/otp` | Number or email, code entry |
| Create account | `/signup` `/signup?for=partner` | Password rules, already registered, field errors |
| Enter code | `/verify` | Paste, countdown, wrong, expired, change number, done |
| Forgot password | `/forgot` | Unknown account, code |
| New password | `/reset` | Rules, done |
| Choose what to do | `/role` | Find a space, List my space |
| Seeker first steps | `/onboarding/seeker` | Skip for now |
| Partner first steps | `/onboarding/partner` | Add first space, skip to dashboard |
| Administrator login | `/admin/login` | Wrong details, two-step code, no access, session ended |
| Administrator forgot password | `/admin/forgot` | Sent |

## Seeker, after login

| Screen | Address | States and actions |
|---|---|---|
| Home | `/home` | Recommended, nearby, recently viewed, continue last search |
| Saved | `/saved` | Remove, undo, compare, unavailable, empty |
| Activity | `/activity` | Enquiries, visits, history, status filter, detail panel, withdraw, reschedule, cancel, accept another time, empty |
| Messages | `/messages/:id` | Search, unread, photo, sent, delivered, read, block, report, empty |
| Notifications | `/notifications` | Filter, mark read, links, empty |
| Account | `/account/:section` | Profile, business, notifications, saved searches, security, switch to partner, delete account |
| Ticket | `/support/tickets/:id` | Replies, close |

Windows that open on top: log in to continue, send enquiry, schedule visit, share, report, photo viewer, filters, confirmations, simulated Google.

## Partner

| Screen | Address | States and actions |
|---|---|---|
| Overview | `/partner` | Totals, listing performance, needs attention, recent activity, profile completion |
| My listings | `/partner/listings` | Eight tabs, view, edit, preview, duplicate, availability, pause, resume, boost, verify, archive, delete, empty |
| Add space | `/partner/add/:id` | Eight steps, automatic draft, resume, save and exit, field errors, photo upload with failure and retry, sent |
| Preview | `/partner/preview/:id` | Listing as seekers will see it |
| Enquiries | `/partner/enquiries` | Accept, decline with reason, suggest another space, start chat, empty |
| Visits | `/partner/visits` | Calendar and list, confirm, propose time, reschedule, cancel, complete |
| Messages | `/partner/messages/:id` | Same as seeker |
| Promotions | `/partner/promotions` | Active, ended, results, purchases, receipt |
| Boost a space | `/partner/boost/:id` | Plan, order, pay, success, failure, retry |
| Verification | `/partner/verification` | Not started, waiting, approved, rejected, new paper needed |
| Verify a space | `/partner/verify/:id` | Papers, review, pay, sent, send again |
| Notifications | `/partner/notifications` | Same as seeker |
| Account | `/partner/account/:section` | Details, business, contact, payments, security, switch to seeker |

## Administrator

| Screen | Address | Actions |
|---|---|---|
| Overview | `/admin` | Totals, growth, categories, recent work |
| Listings and record | `/admin/listings` `/:id` | Search, filter, sort, pages, approve, reject with reason, ask for changes, suspend, restore, history |
| Verification and record | `/admin/verification` `/:id` | Paper viewer with zoom, approve, reject, ask for a new paper |
| Seekers and record | `/admin/seekers` `/:id` | Suspend, restore, history |
| Partners and record | `/admin/partners` `/:id` | Suspend, restore, history |
| Enquiries and record | `/admin/enquiries` `/:id` | View |
| Visits and record | `/admin/visits` `/:id` | View |
| Reports and record | `/admin/reports` `/:id` | Assign, resolve, dismiss, suspend listing |
| Promotions and record | `/admin/promotions` `/:id` | View results and payment |
| Payments and record | `/admin/payments` `/:id` | Dates, status, refund, CSV |
| Revenue | `/admin/revenue` | Verification and boosts only, chart, table, CSV |
| Support and ticket | `/admin/support` `/:id` | Priority, reply, status, close |
| Audit log | `/admin/audit` | Search, filter |
| Settings | `/admin/settings` | Permissions, administrators, notifications, prices, categories, places, security |
| Notifications | `/admin/notifications` | Filter, mark read |

Also: page without permission, session ended, tables shown as cards on phones.

## States across the site

Hover, focus, pressed, chosen, disabled, busy, loading outlines, success, error, empty, offline, try again, no permission, location refused, session ended, unsaved changes, confirmation, undo and short messages.
