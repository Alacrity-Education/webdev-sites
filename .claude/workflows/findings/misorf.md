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
| Finisaje (beside every page, not in the menu) | `/finisaje`, in the menu here |
| Servicii | `/servicii` |
| Contact | `/contact`, the highlighted button |
| Facebook icon | Footer link |
| Floating contact button (phone, WhatsApp, e-mail) | Phone in the header, all three on `/contact` |

## Questions for the company (box on `/contact`)

- Which opening hours apply?
- What are the minimum order, lead time and delivery, and the fiscal and trade register numbers?
- Can the company send photos of the workshop?
- Is the code of the key card FM5-012 or FM2-012?
- What are the H and h1 measures of FM4-005B?
- Are there models of coat hooks to show?

## Choices

- `content/catalogs/<kind>.json` holds the 245 models: code, link to the company's card, position of the product on the card, and the measures. They were read by OCR from the tables on the cards and compared with the cards by eye. The card itself opens on click.
- `src/components/Cutout.tsx` shows only the product out of a linked card, with CSS: no changed copy in git.
- The first screen is the sample knob in its 14 finishes on the tile from the logo. The knobs in `public/images/` are cropped copies of the finish samples, because the originals have the name written above the knob.
- Codes follow the card. For the key FM5-012 the page also gives FM2-012.
- FM4-005B carries a note to check the measures when ordering.
- The legend of the hinges explains the letters of the drawings and of the tables.
- "Over 20 years of experience" is quoted as the company's statement, without a founding year.
- 27 of the 35 wrought-iron photos are shown.
- The accounting department's contact is linked, not copied.

## For the next site

- When a catalogue consists of pictures with a table inside, find the table by its grid lines, then OCR cell by cell and compare with a contact sheet. Tesseract read many "90" as "20" and "M6" as "Mé".
- Text outside the table matters too: some cards say "stânga/dreapta" or "sigle personalizate la cerere".
- To check a catalogue, print the stored values under each picture on a contact sheet (12 to 16 a sheet): 245 models take about 20 sheets.
- Photos already downloaded can be put in the test tools' cache, so the crawl does not ask for them again.
