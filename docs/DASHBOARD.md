# Website dashboard: editor guide and setup

The dashboard is at `/admin`. One account. Nothing on the public site links to it.

## Menu

| Menu | What it is for |
|---|---|
| Overview | New enquiries, drafts, scheduled items, missing pages, suggestions |
| Pages | Heading, intro, banner, extra sections and SEO of the built-in pages |
| Extra pages | Brand-new pages, such as a privacy policy |
| Services, Areas, Guides | Add, edit, copy, reorder, remove |
| Projects | Gallery photos and captions |
| Reviews, FAQs, Videos | Customer reviews, contact page questions, learning videos |
| Home page | Services and the photo strip on the home page |
| Menus | Main menu links (also used in the footer) |
| Business details | Name, phone, booking link, Google links, badges, steps |
| Media | Upload, describe, replace and delete pictures |
| SEO tools | Analytics, Search Console, robots.txt, noindex switch, quote form, backup |
| Redirects and 404s | Old addresses, and missing pages visitors asked for |
| Suggestions | Press "Check the site now" for a list of things to fix |
| Enquiries | Every website form message, calls added by hand, and import of the plain site's `leads.csv` |
| Activity | Who did what and when |

## Saving

- **Publish** puts the change on the site now.
- **Save draft** keeps it without changing the site.
- **Schedule** publishes it at the time you choose.
- **Older versions** (under the editor) brings back an earlier one.

## Ten common jobs

1. **Change a heading or text:** Pages, open the page, type, Publish. An empty box keeps the built-in wording.
2. **Change the phone number:** Business details. Change both "Phone (as shown)" and "Phone link", Save.
3. **Add a picture:** Media, choose the file, describe it, Upload. Then pick its address in any photo box.
4. **Add a gallery photo:** Projects, type the caption, Add, choose the photo and category, Publish.
5. **Add a review:** Reviews, type the name, Add, paste the words exactly, tick permission, Publish.
6. **Add a service:** Services, type the name, Add, fill the boxes, pick its group, Publish.
7. **Add a town:** Areas. It stays hidden from Google until you untick "noindex" on the SEO tab. Write something real about the town first.
8. **Change the Google title and description:** open the page, SEO tab, Publish.
9. **Change a page address:** Address tab. The old address redirects by itself.
10. **Remove a page:** open it, "Move to trash", say where visitors should go. Restore from Trash.

In the big text boxes of an extra section, the buttons add bold, headings, lists, tables and links. "Link to a page on this site" keeps working even if that page's address changes.

# Setup

The dashboard needs a server that runs **Node 20.9 or newer** and a **MySQL or MariaDB** database. Plain file hosting cannot run it.

| Setting (file `.env.local`, never committed) | Meaning |
|---|---|
| `DATABASE_URL` | `mysql://user:password@host:port/database`. Without it the site builds as before, with no dashboard |
| `NEXT_PUBLIC_SITE_URL` | `https://www.the1painter.com` |
| `NEXT_PUBLIC_INDEXABLE` | `true` on the live site only |
| `SMTP_URL`, `LEAD_TO`, `LEAD_FROM` | Email alert for quote requests, for example `smtps://user:password@mail.host:465`. Without them requests only appear under Enquiries |
| `CMS_ORIGIN` | Only if the server cannot call itself on `http://127.0.0.1:PORT` |

**First install**

```
npm ci
npm run build
node scripts/set-admin.mjs
npm run start
```

The first build fills an empty database from the content in the code, including the old-site redirects. Run it behind HTTPS.

**Create or reset the login:** `node scripts/set-admin.mjs` asks for a username and password (12 characters or more). Without shell access, `node scripts/set-admin.mjs --sql` prints SQL to paste into phpMyAdmin. Five wrong tries lock sign-in for 15 minutes. You are signed out after 60 minutes of no activity.

**Updating the code:** pull, `npm ci`, `npm run build`, restart. Keep the `.data` folder: it holds uploads and backups.

**Backups:** one file a day in `.data/backups` (last 14 kept), and "Download a backup" in SEO tools. Neither holds pictures or the password. Also copy `.data/uploads` and, ideally, take a database dump (`mysqldump the1painter > backup.sql`). There is no one-click restore: restore a database dump.

**If it breaks:** read the server log. Check that the database is running and `DATABASE_URL` is right. Without the database the public pages already built keep showing, but editing stops. To go back to the plain site, remove `DATABASE_URL` and build again; dashboard edits are then not shown.
