# Bold Beauty

A responsive, dependency-free, static website for Jade’s Bold Beauty in Lowton. Based on the approved black-and-white homepage concept.

## Work locally

Requires Node.js 20 or newer.

- `npm run build` generates `dist/`.
- `npm run check` validates generated pages, links, assets and structured data.
- Serve `dist/` with any static HTTP server.

Edit shared business details, treatment descriptions, qualifications and supplied review excerpts in `src/data.mjs`. Layouts are in `scripts/build.mjs`; styles and the accessible mobile menu are in `public/`.

## Content and imagery

The logo is Jade’s supplied logo, resized without redesign. The lash photograph is Jade’s supplied treatment image, rotated for correct display and exported to WebP. Lip and skin panels use original line illustrations until further client photographs are available. Review excerpts come from supplied Google review screenshots. No review count is hardcoded. Prices and availability remain authoritative on Booksy.

## Review before launch

- Confirm the treatment wording, business address, eight years of experience and qualifications with Jade.
- Obtain any remaining treatment photographs, opening hours, privacy contact details and policies. Do not invent missing details.
- Production canonical domain: https://www.boldbeauty.uk (the apex redirects to www).
- Production builds allow crawling and indexing, with canonical URLs, absolute social URLs and a four-page sitemap. VERCEL_ENV=preview or development keeps HTML and robots.txt blocked. The 404 remains noindex. Vercel also protects preview deployments. Verify the live domain in Search Console and submit /sitemap.xml after launch.
- Privacy notice is a factual draft describing this build; Jade should approve business-specific processing details before launch.
- No analytics, advertising, accounts or booking database are included. Bookings stay on Booksy.

## 29 October additions

Jade’s two portrait uploads are used in the homepage introduction and About page. The supplied price menu drives both the visible service menu and WhatsApp enquiry totals. See `src/services.mjs`, `public/pricing.mjs`, `src/price-menu.mjs` and `public/enquiry.mjs`.

The enquiry supports removable selections, conditional lash bundle prices and optional name/client status/message fields. It prepares a WhatsApp message; it neither creates nor confirms an appointment. Model prices are explicitly labelled and explain the portfolio photograph condition. Booksy remains the booking system. No health questions are collected by this form.

Relevant Mane reference patterns: categorised prices, removable shortlist, running guide total, selections carried to WhatsApp, clear distinction between enquiry and booking, and practical arrival links. Not added without client data: opening status, parking instructions, expiry dates, staff pricing or memberships.


## Homepage portrait quality
The homepage uses a native 500 × 800 crop from Jade’s PNG collage, exported at higher WebP quality without upscaling. The portrait is fitted within its panel rather than enlarged to fill half a wide screen. A full-bleed portrait on large/high-density screens will need an individual original photograph; the collage limits available detail. Header styling remains the approved white version pending a design decision.

## Header logo clarity
The shared logo uses a lossless 512 × 443 PNG export of Jade’s original 2047 × 1770 artwork. Header display dimensions preserve the artwork’s aspect ratio: 120px desktop width and 92px mobile width. Sticky content offsets follow the larger mark, and the footer logo has an explicit block width. No logo lettering or artwork was redrawn.


October 30: Added Jade's supplied working photographs, treatment galleries and 2025 award certificates. The opening image now shows a selection of her work as requested in her voice note. Photo captions preserve the supplied treatment identifications, and immediate lip blush results are identified as such. The skin section awaits a confirmed treatment photo. Original supplied artwork is retained; web exports are resized WebP derivatives.
October 30 follow-up: Added the supplied microneedling image to the Skin & Facials card and treatment section, replacing the illustration. Treatment-page image preserves the full photograph.
UV update: UV light-cured adhesive is included as standard at no extra cost. Home teaser and detailed lash feature explain the process, qualified comfort/retention benefits and aftercare. New Russian lash, facial and lip blush images added.
Homepage hero now uses a rounded six-photo mosaic inspired by the supplied reference, with the existing typography and monochrome palette.

## 24 November 2026 search visibility fix
Removed preview indexing restrictions from production HTML, robots.txt and response headers. Added canonical URLs, og:url, salon identity URL and sitemap; clarified the homepage title and description for eyelash extensions in Lowton. Production and preview builds both pass the link, asset, structured-data and indexing checks. Search Console indexing requests and ranking assessment remain separate from deployment.
