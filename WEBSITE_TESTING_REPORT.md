# Website Testing Report

## Build

- Production build: passed
- Build command: `npm run build`

## Route status

| Route | Status |
|---|---:|
| `/index.html` | 200 |
| `/wellness.html` | 200 |
| `/water-hydration.html` | 200 |
| `/products.html` | 410 |
| `/products/leveluk-k8.html` | 410 |
| `/opportunity.html` | 410 |
| `/api/products` | 410 |
| `/api/enquiries` | 410 |
| `/compliance/ENAGIC-ISO-9001.pdf` | 410 |

## Responsive validation

- Desktop viewport: 1440 x 900
- Mobile viewport: 390 x 844
- Mobile document width remained 375 px within the 390 px viewport, with no horizontal overflow detected

## Screenshots

- [Desktop homepage screenshot](desktop-homepage.png)
- [Mobile homepage screenshot](mobile-homepage.png)

## Remaining manual review

- Desktop dropdown hover and keyboard behavior
- Mobile menu accordion interactions
- Owner verification of contact and founder details
- Event image permission review
- Enagic written authorization
