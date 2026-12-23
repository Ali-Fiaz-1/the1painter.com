# The Number 1 Painter - final plan (waiting for approval)

## Already done (local only, not on staging, not committed)
- Services structure from the client's list, 5 parents with children: Residential Painting (Interior, Exterior, Commercial, Cabinet & Refinishing, Brick), Home Remodeling (Bathroom, Kitchen), Carpentry (Deck Building & Repair, Wood Repair, Deck & Fence Staining), General Contracting (Drywall Repair), Mold & Moisture Assessment (Odor Removal, Stucco Repair).
- Pages: /services hub, 18 service pages, /locations, 12 city pages, simple /estimate (book online + call).
- Header mega menus: hover "Services" shows the 5 groups with their children; hover "Service Areas" shows the 12 communities.

## Phase A - Approve structure (now)
Client checks the services list, the 12 areas and the menu wording.

## Phase B - Company pages (header + footer)
About Us, How It Works, Our Standard (professional standards), Warranty, Reviews (Google slider + link), Projects/Gallery (client-owned photos), Homeowner Questions (FAQ), Customer Learning Center (training videos), Contact / Request an Estimate (full form UI).

## Phase C - Pages the old footer links to
Construction Cleanup, Maid Joyful Cleaning (sister company), Make-Ready Services; Apartment, Rental Property and Airbnb painting as sub-pages under Commercial / Make-Ready.

## Phase D - Area depth
City pages already list ZIPs and neighbourhoods. Next: neighbourhood pages (about 35, e.g. Brookside, Rose District) and city x service pages, only with real local copy so they are not thin duplicates. Big cities first.

## Phase E - Helpful content
Painting-problems articles (52), House Painting Cost in Tulsa, DIY Partnership / DIY Savings, Better Contractor Experience.

## Phase F - Forms and data
Estimate form with spam protection, email to the business, MySQL storage (needs a Node-capable host or PHP endpoint). Admin later.

## Phase G - SEO, QA, launch
301 redirects for the 325 old URLs, sitemap, robots, schema, alt text, Lighthouse, real-phone tests, remove noindex, switch domain.

## Things you may have missed (need a decision)
1. Legal pages: Privacy Policy, Terms, accessibility statement (footer usually needs them; the old site has none listed).
2. Estimate form: which fields, where requests go (email), and where they are stored.
3. Hosting: staging is static. A form with a database needs a Node host or a PHP/MySQL endpoint.
4. Business email and owner names on the public site - only with the client's OK.
5. Real Google rating, more review text, and the Google link used in the footer.
6. Commercial / rental / Airbnb: kept under Commercial Painting and Make-Ready, or their own menu group?
7. Limewash, caulking, pressure washing, popcorn ceiling removal, sell-ready, repair & maintenance are on the old site but not in the client's list. Add as extra services or leave out?
8. Which 5-year warranty wording the client confirms.
9. Photos for the newer service pages (mold, odor, stucco, commercial) - only client-owned or free stock.
10. Spanish version? Not on the old site, so not planned.
