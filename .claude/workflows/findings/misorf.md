# Misorf (site/misorf)

Furniture hardware maker in Sângeorgiu de Mureș. Official site: https://www.misorf.ro/ (Romanian only), read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home icon | `/`, through the logo |
| Confecții metalice | `/confectii-metalice` |
| Butoni | `/butoni` |
| Șilduri | `/silduri` |
| Chei | `/chei` |
| Mânere și inele trăgătoare (dropdown): fixe, mobile, îngropate | Same dropdown: `/manere-fixe`, `/manere-mobile`, `/manere-ingropate` |
| Balamale (dropdown): cu aripi plane, cu cep | Same dropdown: `/balamale-cu-aripi-plane`, `/balamale-cu-cep` |
| Finisaje (beside every page, not in the menu) | `/finisaje`, now in the menu |
| Servicii | `/servicii` |
| Contact | `/contact`, the highlighted button |
| Facebook icon | Footer link |
| Floating contact button (phone, WhatsApp, e-mail) | Phone in the header, all three on `/contact` |

## Open placeholders (box on `/contact`)

- Opening hours; minimum order, lead time and delivery; fiscal and trade register numbers; photos of the workshop.

## Choices

- `content/catalogs/<kind>.json` holds the 245 models: code, link to the company's card, position of the product on the card, and the measures. They were read by OCR from the tables on the cards and compared with the cards by eye. The card itself opens on click.
- `src/components/Cutout.tsx` shows only the product out of a linked card, with CSS: no changed copy in git.
- The first screen is the sample knob in its 14 finishes on the tile from the logo. The knobs in `public/images/` are cropped copies of the finish samples, because the originals have the name written above the knob.
- Codes follow the card. Exceptions: the key card FM5-012 is printed "FM2-012", which is also a knob, so the page says both.
- FM4-005B is published with H 56 and h1 60; both are shown as published, with a note to check when ordering.
- The home page dates its model counts (company pages updated in July 2015); the services and wrought-iron pages were updated in October 2014 (sitemap).
- The hinge drawings say `hi` and `li`, the tables `h1, h2, l1, l2`; the legend explains both.
- "Over 20 years of experience" is quoted as the company's statement, without a founding year.
- Coat hooks are mentioned in the company's text but have no models, so there is no page.
- Eight of the 35 wrought-iron photos are not shown: duplicates or near-duplicates, people or a company name in the picture, one turned on its side.
- The accounting department's contact is linked, not copied.

## For the next site

- When a catalogue consists of pictures with a table inside, find the table by its grid lines, then OCR cell by cell and compare with a contact sheet. Tesseract read many "90" as "20" and "M6" as "Mé".
- Text outside the table matters too: some cards say "stânga/dreapta" or "sigle personalizate la cerere".
- To check a catalogue, print the stored values under each picture on a contact sheet (12 to 16 a sheet): 245 models take about 20 sheets.
- Photos already downloaded can be put in the test tools' cache, so the crawl does not ask for them again.
