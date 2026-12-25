# Launch checklist: www.the1painter.com
## Quote form

The Contact page form posts to `lead.php`, so the host must run PHP (not yet confirmed for Network Solutions).

1. Create `lead-config.php` in the folder **above** the public web folder: `<?php return ['to' => 'where-requests-go@example.com', 'from' => 'website@the1painter.com'];`
2. Send one test request and check it arrives (look in spam too).
3. Every request is also saved to `leads/leads.csv` in that same upper folder. If neither email nor the file works, the visitor is told to call.


Upload package: `launch/the1painter-www.zip` (about 70 MB, not stored in Git). It is built to be indexed by Google, with all addresses on https://www.the1painter.com.

## Before upload
- [ ] Get hosting access from the client (Network Solutions, web folder `/htdocs`).
- [ ] Download a full copy of the current live site. This is the way back if something goes wrong.
- [ ] Ask: keep the Facebook pixel (ID 1564156625206654, on the live cost guide)? The new site has none.
- [ ] Ask: are the price ranges current? Address and opening hours?

## Upload
- [ ] Unzip into the web folder, including the hidden `.htaccess` file.
- [ ] Remove the old site's files after the backup, so old pages cannot be served instead of redirects.

## Right after upload
- [ ] Home page, a service page and a town page open over https.
- [ ] `http://` and the address without `www` both end up on `https://www.` (set this in the hosting panel; the package does not force it).
- [ ] Old addresses redirect, for example `/about.html` to `/about-us/`. The 330 redirects are tested on staging only; the client's server has not been tested.
- [ ] A made-up address shows the "painted over" 404 page.
- [ ] `/robots.txt` allows crawling and `/sitemap.xml` opens.
- [ ] Submit the sitemap in Google Search Console.
- [ ] Website link on the Google Business Profile is correct.

## Note
The pages include a small website preview script for Systematic IT Solutions. It does nothing unless the site is opened inside our preview frame. It can be removed before launch if preferred.
