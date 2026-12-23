# livcodesign: Livco Design, print shop in Bucharest

Source: http://www.livcodesign.ro/ (Romanian only). No `robots.txt`, no terms page, no copyright notice; the cookie page has no rule on reuse. Read in December 2026.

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

- Telephone number and opening hours: none on the pages. The contact route is the e-mail address.
- What the direct mailing service includes: the source only names it.
- Year of the internal analysis behind the figures on `/despre-noi`; current figures.
- Photos of the shop and of printed work.

## Decisions

- Figures from the "Pe scurt" list have no date, so they stand only on `/despre-noi`, under a heading that says where they come from. The home page and the portfolio page have none ("peste 250 clienti" stands on the original portfolio page too). The counters on the original home page and the sum invested "in the last year" were left out.
- "București, sector 3" for the workshop and the CUI come from the waste programme (registered 5 July 2023). The contact page gives the street and gate, and sector 6 for the registered office.
- Print speeds: the services page (330 x 1000 mm, 9,300 and 15,000 A4 sheets per hour) and the C1085 description (330 x 487 mm, 5,100 sheets per hour) are kept on their own pages, as published. To be confirmed by the company.
- One recommendation is signed "Brand Manager" on the recommendations page and "Marketing and Sales Brand Manager" on the home page; the first is used. Texts got diacritics and corrected typing errors. One is in English, as published.
- The groups on `/producem` and the list of what to write when asking for an offer are ours.
- Machines are grouped by the kind of work; the names are as published.
- Not checked: the Facebook link.

## For the next site

- A logo made of simple shapes can be the first screen. Here the four squares, at the same proportions, each lead to one of the four services.
- A print shop without photos of its work: small drawings of the products (`src/blocks/Glyph.tsx`, 22 of them, one colour each) make the product list easy to scan. They can be recoloured for another print shop.
- Small logos: when tracing gives soft edges, fit the letters of a similar open font to the letter boxes measured in the image. Open Sans Condensed SemiBold matched here.
- Map: `https://api.openstreetmap.org/api/0.6/map.json?bbox=...` answers curl's default name. Labels are HTML over the SVG.
- The published logos and the machine photo are local copies, converted to WebP.
