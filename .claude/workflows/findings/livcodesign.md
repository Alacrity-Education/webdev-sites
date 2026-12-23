# livcodesign: Livco Design, print shop in Bucharest

Source: http://www.livcodesign.ro/ (Romanian only). No `robots.txt`. Read in December 2026.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order.

| Original | Here |
| --- | --- |
| prima pagina | `/`, reached from the logo |
| despre noi | `/despre-noi` |
| servicii | `/servicii`, with sections `#offset`, `#digital`, `#finisari`, `#direct-mailing` |
| producem | `/producem` |
| portofoliu | `/portofoliu` |
| recomandari | `/recomandari` |
| echipamente | `/echipamente` |
| contact | `/contact`, with `#oferta` |
| cookies | external link in the footer (this site sets no cookies) |
| program reducere deseuri | external PDF link in the footer and on `/despre-noi` |

## Open placeholders

- Telephone number and opening hours.
- What the direct mailing service includes.
- Current figures (`/despre-noi`).
- Photos of the shop and of printed work.

## Decisions

- No business figures on the pages. The clients stand under "Clienți cu care am lucrat"; people who signed recommendations are shown without job titles.
- "București, sector 3" for the workshop and the CUI come from the waste programme.
- Recommendations are quoted with diacritics. One is in English, as published.
- The groups on `/producem` and the list of what to write when asking for an offer are ours.
- Machines are grouped by the kind of work; the names are as published.

## For the next site

- A logo made of simple shapes can be the first screen. Here the four squares, at the same proportions, each lead to one of the four services.
- Small drawings of the products (`src/blocks/Glyph.tsx`, 22 of them, one colour each) make the product list easy to scan. They can be recoloured for another print shop.
- Small logos: when tracing gives soft edges, fit the letters of a similar open font to the letter boxes measured in the image. Open Sans Condensed SemiBold matched here.
- Map: `https://api.openstreetmap.org/api/0.6/map.json?bbox=...` answers curl's default name. Labels are HTML over the SVG.
- The published logos and the machine photo are local copies, converted to WebP.

## Questions for the company

- Which telephone number and opening hours should be shown?
- Which figures describe the print shop today?
- May the client names and recommendations stay?
- Which print speeds apply to the present machines?
