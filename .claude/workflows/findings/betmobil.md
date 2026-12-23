# betmobil

Source: https://betmobil.ro/ (Romanian only). `robots.txt` answers 404, so no rules; no terms page.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| COMPANIA (front page and company text) | `/` and `/compania` |
| GALERIE | `/galerie`, the same six photos |
| SERVICII | `/servicii`, first entry of the dropdown |
| SERVICII: Închiriere pompă de beton | `/inchiriere-pompa-de-beton` |
| SERVICII: Închiriere vibrator beton | `/inchiriere-vibrator-beton` |
| SERVICII: Ofertă financiară | `/oferta-financiara`; the request form stays on the company's own page, linked |
| CONSULTANTA | `/consultanta` |
| CONTACT | `/contact` |

Coring is one of the three services on the original front page, where its tile leads to carotaribucuresti.ro; here it is `/servicii#carotare`, also in the dropdown.

## Placeholders

- `/servicii`: rental rates; materials and depth for coring.
- `/contact`: opening hours, postal code, tax code, trade register number.

## Questions for the company

- What are the opening hours and company registration data?
- What are the rates, and is there a minimum order or a minimum rental time?
- Which materials and depths can be cored, and where?
- Should the coring section also link to carotaribucuresti.ro?
- How many pumps and vans are there today, and is every pump a P 715?
- Is about 100 m or more the usual horizontal distance without a relay?
- Are there larger photos of the team, the vibrators and a coring job?

## Choices to confirm with the company

- Pumping distances on the front page are those of the P 715 data sheet; "over 200 m" is always tied to the relay system.
- Vibrators and coring are shown with drawings until the company has its own photos of them.
- Free transport is stated for vibrators only.
- One number plate in a photo is blurred.

## For the next site

- A drawing to scale can replace a stock photo: `src/components/drawings.tsx` holds four small SVGs that use only published measurements.
- Text in an SVG needs its own larger `font-size` on phones (a media query on the `<text>` class is enough).
- A ground line that continues past the page column: draw it far beyond the `viewBox`, `overflow: visible` on the SVG and `overflow: hidden` on the section.
- A two-colour logo of 465 px, enlarged 16 times and split by the red channel, traces cleanly with `potrace`, one path per colour.
