# Admin dashboard (CMS) plan: The Number 1 Painter

Status: approved and built on 2026-12-26 (branch `cms`). See DASHBOARD.md and DASHBOARD_TEST_REPORT.md.

## 1. Site type

**Business site** (services, areas, projects, reviews, no basket). Core pack + Business pack. No orders area.

## 2. Recommended order

1. **Launch the current site first.** It is finished and waiting only on the client.
2. **Then build the dashboard**, so it does not delay the launch.

## 3. What has to change to make editing possible

Today the site is Next.js 16 exported as plain files. Edits from a dashboard need a running server and a database.

| Item | Now | With the dashboard |
|---|---|---|
| Server | Plain files | Next.js on Node |
| Content | TypeScript files in `src/content` | MariaDB/MySQL, seeded from those files |
| Hosting | Client uses Network Solutions; staging on Hostinger | A host with Node and MySQL. The staging server has Node 24 and MariaDB installed; that the hosting plan can run a Node app is **not yet confirmed** |
| New packages | None | A MySQL driver (`mysql2`) |

Public design, wording, URLs, titles and schema stay the same.

## 4. Build

- **Admin:** `/admin`, one account, username and password set by the owner from a script. Five wrong tries lock it for 15 minutes.
- **Menus:** Overview, Pages, Services, Areas, Projects, Reviews, FAQs, Guides, Media, Menus, Redirects and 404s, SEO tools, Suggestions, Enquiries, Settings, Activity. No blog unless the client wants one.
- **Tables:** admins, login_attempts, pages, sections, revisions, services, service_groups, areas, projects, testimonials, faqs, media, menus, redirects, not_found_log, leads, settings, activity_log.
- **Folders:** `src/app/admin/`, `src/lib/db/`, `scripts/set-admin.mjs`, `db/schema.sql`. Passwords and keys in an environment file that is not committed.

## 5. Phases

| Phase | Build | Done when |
|---|---|---|
| 1 | Database, login, empty dashboard | Sign-in and lock-out work; every admin URL is protected |
| 2 | Move content into the database; page and service editors | All 64 pages match the baseline |
| 3 | Media, menus, settings, FAQs, reviews, projects, areas | The whole site is editable |
| 4 | SEO tools, redirects, 404 log, sitemap, robots | A changed URL redirects itself; the 330 old redirects still work |
| 5 | Suggestions, enquiries, extras | Suggestions match real problems |
| 6 | Full round-trip test and short editor guide | Every dashboard edit appears on the site, or is listed as failed |

## 6. Extras proposed

| Feature | Why | Needs |
|---|---|---|
| Quote request form, saved as enquiries and emailed | The site only has call and Housecall Pro booking | Client's OK and an email address; collects personal data |
| Analytics with call and booking click counts | No way today to see which pages bring customers | A Google Analytics ID and a privacy policy |
| Privacy policy page | None exists | Client approval of the text |
| Search Console and sitemap submission | Needed to watch the move from the old site | Client's Google account |
| Review request link and QR code | Helps collect new Google reviews | The Google review link |
| Daily database backup with download | Protects the client's content | Included in the build |

## 7. Risks

- Network Solutions may not run Node. If so, the domain has to point to another host.
- Moving content into a database can change pages by accident. The baseline comparison is there to catch that.
- New area pages with copied text can hurt rankings. The dashboard will warn and keep them as drafts.

## 8. Baseline

`docs/baseline-2026-12-25.csv` records all 64 pages (staging).

| Check | Result |
|---|---|
| Missing title, description, H1, canonical, share image or schema | 0 |
| Duplicate titles or descriptions | 0 |
| Images with no alt attribute | 0 |
| Titles over 60 characters | 19 |
| Descriptions over 160 / under 110 characters | 2 / 4 |
| Pages under 600 words | 10 |
| Indexing | All `noindex` (correct for staging; must be switched on at launch) |
| Analytics, Search Console, privacy policy | None |
