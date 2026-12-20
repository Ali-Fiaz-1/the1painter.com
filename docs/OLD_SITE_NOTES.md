# Old site notes: https://www.the1painter.com/

Fetched 2026-12-18 (read-only). Nothing invented; everything below is from the live site.

## What the business is
**"The Number 1 Painter" (also "The Number 1 Painter & Remodeling Co. / Professionals")** is, by its own copy, a **referral and professional-matching company**, not a contractor. Homeowners in Greater Tulsa, OK submit a project, and the company matches them with *independent* painting/remodeling professionals (not employees). Legal wording repeats on every page ("performed by independent professionals..."). **Keep this disclaimer in any redesign.**
- Tagline on city/gallery pages: "Because Nobody wants Number 2 On Your House!"
- Footer statement: "WE CONNECT HOMEOWNERS WITH QUALIFIED INDEPENDENT PROFESSIONALS"
- Phone: **918-800-2714** (`tel:+19188002714`). No email, street address, hours or licence number found on the pages read.
- Claims used on site (quote, do not extend): Independent Professionals, Background Checked, Qualifications Evaluated, Project Matching, Clear Written Scope, Final Walkthrough, **5-Year Workmanship Warranty on qualifying work** (seal image), "59 Customer Reviews" (shown as review screenshots).
- Org schema (home): name, url, telephone, description, areaServed: Tulsa, Broken Arrow, Bixby, Jenks, Owasso, Sapulpa, Sand Springs, Glenpool, Coweta, Wagoner, Catoosa, Claremore.

## Forms / CTAs
No on-site forms at all. Every "Start My Project / Get Matched" button is an external **Housecall Pro** booking link:
`https://book.housecallpro.com/book/The-1-Painter/33b4c150835943f8a9e95fd988ba1a79?v2=true`
plus `tel:` links. A real enquiry form + MySQL would be an upgrade (decision needed).

## Page list / navigation
Top bar: "The Number 1 Painter connects homeowners with qualified independent painting & remodeling professionals. Greater Tulsa • 918-800-2714".
Nav: Services (#services) · Locations · Our Standard (#standards) · Reviews · Projects (gallery) · About Us · How It Works · **[Start My Project]** button.

Core pages (all `.html`, static): `index`, `about-us`, `how-it-works`, `locations`, `reviews`, `gallery`, `professional-standards`; services: `interior-painting`, `exterior-painting`, `cabinet-painting`, `bathroom-remodeling`, `kitchen-remodeling`, `deck-building`, `carpentry`, `general-remodeling`, `general-contracting`.
Sitemap has **312 URLs** (some stale, e.g. `about.html` vs `about-us.html`). Extra core pages in sitemap: `warranty`, `diy-savings`, `diy-partnership`, `house-painting-cost-tulsa`, `residential-painting-project-gallery`, `former-that-1-painter-tulsa`.
Programmatic local SEO: 12 city folders `/tulsa/ /broken-arrow/ /bixby/ /jenks/ /owasso/ /sapulpa/ /sand-springs/ /glenpool/ /coweta/ /wagoner/ /catoosa/ /claremore/`, each with `index.html` plus ~12-22 service sub-pages (brick-painting, cabinet-painting, carpentry, caulking, deck-staining, diy-partnership, drywall-repair, exterior-painting, fence-staining, interior-painting, limewash, mold-removal, odor-removal, popcorn-ceiling-removal, pressure-washing, repair-and-maintenance, sell-ready-services, stucco-repair...). Tulsa also has neighbourhood pages (brookside, cherry-street, maple-ridge, midtown, southern-hills painters). Plus **52 `/painting-problems/...` pages**. robots.txt: `Allow: /` + sitemap.
**SEO to preserve:** keep these URLs (or 301 them) when going live.

## Services (home copy)
Interior Painting; Exterior Painting; Cabinet Painting; Bathroom Remodeling; Kitchen Remodeling; Deck Building; Carpentry; General Remodeling; General Contracting. Each has a one-line blurb on home and a full page with the same template: "Designed around the finished result", "What we can include" (bullets), "What makes our approach different", "Questions worth asking before you hire" (scope / who is responsible across trades / how work is reviewed), "Professional standard" checklist, CTA "Let's talk about your project."
Gallery categories: Interior, Exterior, Cabinets, Drywall & Prep, Popcorn Removal, Deck & Fence, Commercial Specialty, Odor/Mold Removal, Sell Ready.

## Home page sections (order)
1. Top bar + sticky nav 2. Hero (eyebrow "Professional referral & matching services for Greater Tulsa homeowners"; H1 "Connecting Homeowners With Qualified Painting & Remodeling Professionals."; lead; 2 CTAs; 4 trust chips; warranty seal)
3. "Homeowners Say It Best" (2 review screenshots) 4. Trust strip (Locally Served / Professionally Standardized / Clear Written Scope / Final Walkthrough / 5-Year Warranty)
5. Services grid (9 cards) 6. "Professional isn't a label. It's a process." (6-point checklist: identify surface, define prep, match primer/coating/sheen, protect home, inspect + walkthrough, 5-year warranty)
7. **Customer Learning Center**: 8 training videos (mp4, ~1 min each): general-paint-fundamentals, surface-prep-standards, professional-painter-overview, paint-fundamentals-59sec, exterior-paint-systems-uv-protection, painting-safety-overview, professional-painting-quality-control, wood-trim-cabinet-painting (with poster JPGs). Videos NOT downloaded (size); can be reused.
8. Footer (logo, services links, disclaimer).

## SEO details
- Home title: "The Number 1 Painter Your Trusted Partner Connecting Painters and Remodeling Professionals with Homeowners." (too long/odd); meta description present; canonical, robots, OG title/desc/image (`/assets/approved-home-hero.jpg`).
- Many inner pages have the generic title "The Number 1 Painter" (weak) and some lack meta description (locations, gallery). Schema: Organization (home), Service (service pages, provider type HousePainter + GeneralContractor, areaServed "Greater Tulsa, Oklahoma"), CollectionPage (gallery), HomeAndConstructionBusiness (city pages). City title pattern: "House Painters in Tulsa, OK | Interior & Exterior Painting | The Number 1 Painter".

## Design on old site
- Colours (logo + CSS vars): purple `#4B168C` (navy var), magenta/pink `#E91E73` / `#F20B72`, violet `#6B20C9`, teal/cyan `#00AFA5`, tints `#F5EAFB` `#FFF9FD`, line `#E5D5EE`, ink `#35105F`, muted `#6E527F`.
- Fonts: Inter body; header lettering "Arial Black". Radius 24px. Generic template look.
- Logo: glossy cartoon, purple roof + hammer + paintbrush, teal "#" house window, teal/pink paint splashes, wood deck, wordmark "The Number 1 Painter & Remodeling". Bright and busy, so the redesign needs a cleaner wordmark lockup or a tidied variant (ask owner/client).

## Assets downloaded (`assets/`)
`assets/img/`: header-logo-number1-painter-remodeling.png (main logo), approved-header-logo.png, warranty-seal.png, favicon.png, hero + service photos (approved-interior, exterior-painting-3, cabinet, bathroom-remodeling-new, kitchen-remodeling-new, approved-deck, carpentry_image_5, sell-ready-services, approved-home-hero, approved-cabinet-kitchen, painting-project-photo-01), 3 video poster JPGs. `assets/gallery/`: 11 project photos. `assets/reviews/`: 3 sample screenshots (59 exist: `reviews/review_001..059.jpg`).

## Content / rights flags (need owner/client decision)
1. **Reviews are screenshots of Google reviews that name "That 1 Painter" / "Josh and his team"**, i.e. a previous/different brand name (sitemap also has `former-that-1-painter-tulsa.html`). Using them on a redesign could be misleading; confirm with client. Reviewer names/photos are real people's data; I recommend retyping with permission or a Google reviews embed instead of reusing screenshots.
2. Photos: some gallery images look like stock/web-sourced ("Rectangle-4376", "Andrews-Copy", "64-1024x538", filenames from a WordPress export). I could not verify who owns them. Client should confirm before launch.
3. Warranty / "background checked" / "5-year" claims are the client's own; carry over verbatim only.
4. Videos are the company's "professional training" clips; ownership unverified.
5. Not yet read in detail: the ~290 city/service/painting-problems pages. Fetchable later for content migration.
