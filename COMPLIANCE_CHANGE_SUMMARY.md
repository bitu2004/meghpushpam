# Meghpushpam Website Compliance Change Summary

## Public navigation

The public navigation now contains exactly six main items:

1. Home
2. About Us
3. Wellness Academy
4. Events & Education
5. Legal & Compliance
6. Contact Us

Dropdown totals are exactly twelve submenu items: four Wellness Academy items, three Events & Education items and five Legal & Compliance items.

## Removed public functionality

- Product catalogue, product detail routes and product API responses
- Product and Kangen water images from public assets
- Product specifications, search, brochures and commercial presentation links
- Product enquiry, newsletter and demo submission endpoints
- Business opportunity, recruitment, team, company and news routes
- Public Enagic compliance document assets
- Legacy referral tracking
- Public commercial and referral navigation

The public server returns HTTP 410 for removed products, opportunity, distributor, team, company, news, FAQ, compliance asset and API routes.

## Private review status

The proposed website is a restricted review version, not a public or officially authorized website. The public contact page intentionally shows verification-required placeholders for the website owner, email, telephone number and location. Founder information and independent-distributor identification remain unverified until written approval is provided.

## Outstanding approvals

- Written authorization from Enagic India for the independently developed website
- Approval for distributor identification and company-related wording
- Approval for any distributor training or presentation resources
- Authorization for any future use of Enagic trademarks or branded materials
- Owner-verified contact details and founder/operator information
- Verification of all event images and event listings
- Legal and privacy review of any future contact form or analytics

## Private asset backup

The following public product/compliance assets were moved to `private-backup/public-removed-assets/` for preservation:

- `public/compliance/`
- `public/images/banner-img1.png` through `public/images/banner-img8.png`

## Verification

- `npm run build` passes
- Educational homepage and wellness routes return HTTP 200
- Product, opportunity, distributor and compliance routes return HTTP 410
- Product, enquiry and newsletter APIs return HTTP 410
- Public sitemap contains educational routes only
- Desktop and mobile homepage screenshots were generated
