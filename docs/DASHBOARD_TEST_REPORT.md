# Dashboard test report (2026-12-26)

Tested on a local production build with a private test database. **Not tested on any hosting.**

## Round-trip and security tests: 83 passed, 0 failed

Script: `scripts/test-cms.mjs`. Every check reads the public page or the response, not the preview.

| Skill test | Result |
|---|---|
| 1 Heading and text | Pass |
| 2 Bold, italic, heading, list, table | Pass |
| 3 Internal link follows an address change; old address redirects | Pass |
| 4 External link new tab and nofollow | Pass |
| 5 SEO title, description, social tags | Pass |
| 6 Canonical, noindex, removed from sitemap | Pass |
| 7 Upload, alt required, WebP and sizes, replace | Pass |
| 8 Hide and reorder sections | Pass |
| 9 Menu on every page | Pass |
| 10 Phone in page, header and schema | Pass (phone only; the site has no street address or hours) |
| 11 FAQ on page and in schema | Pass |
| 12 Scheduled publish | Pass |
| 13 Trash with 410 or 301, restore | Pass |
| 14 New service under a group, and a new extra page | Pass |
| 15 Restore an older version | Pass |
| 16 Redirects: chain, loop, CSV, 404 log, old-site addresses | Pass |
| 17 robots.txt rule, noindex switch | Pass |
| 18 Custom JSON-LD, invalid refused | Pass |
| Business: area draft hidden, project, enquiry, CSV, backup | Pass |
| Signed out: every screen and export refused | Pass |
| Wrong password lock, wrong CSRF token, script injection, non-image upload, private files | Pass |

Bugs the tests found, now fixed: redirects took a few seconds to apply; new gallery photos and reviews did not reach the page; changing an address lost the built-in banner; changing an address back created a redirect loop.

## Other checks

| Area | Result |
|---|---|
| Public pages, server build against the launch build | 64 pages, no differences in title, description, canonical, share image, text, internal links or schema |
| Public pages, static build against the launch build | 64 pages, no differences; no admin files in the output |
| Type check and lint | Clean |
| Dashboard in a browser | Sign-in and editor work on phone and desktop widths, no console errors. Only the sign-in, list and editor screens were looked at |
| Page weight | The server build sends 9 to 17 KB more (compressed) per page than the static build, because published content travels with the page |
| Not tested | Real hosting, HTTPS, screen reader, load, a speed score, the Analytics ID with a real account, restoring a backup |

## Audit table (baseline of 2026-12-25)

| Found | Now |
|---|---|
| 19 titles over 60 characters | Still there. Listed in Suggestions; wording change needs approval |
| 2 descriptions over 160, 4 under 110 | Still there, same reason |
| Guides and pages with little text | Still there (4 guides, 2 pages flagged) |
| All pages noindex | Correct for staging; the live build turns it on |
| No analytics | Box ready in SEO tools; needs the client's ID |
| No Search Console | Box ready; needs the client's Google account |
| No privacy policy | Can now be added under Extra pages; needs client-approved text |

## Added beyond the request

| Addition | Why | Where | Tested |
|---|---|---|---|
| Daily backup, 14 kept | Protects content | `.data/backups` | A file was created |
| Phone menu button | Menu filled the screen | Dashboard | In the browser |
| `--sql` option for the login script | Hosts without a shell | `scripts/set-admin.mjs` | Not run |
| "Someone else saved this" warning | Avoids overwriting | Editor | Not run |

## Not built

- Email alerts are built but tested only against a local mail catcher; they need the client's mail server (`SMTP_URL`, `LEAD_TO`).
- Autosave and preview of a draft before publishing.
- Reusable blocks, a footer menu separate from the main menu, default share image and title ending, site-wide head code.
- Consent banner for analytics (ask the client whether it is needed).
- Review request link and QR code (needs the Google review link).
- One-click restore of a backup, user roles, blog, orders.
