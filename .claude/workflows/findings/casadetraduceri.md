# casadetraduceri

Redesign prototype for Casa de Traduceri, translation and interpreting company in Bucharest, sector 3. Source: https://casadetraduceri.ro/ (Romanian, with a real English version under `/en/`), read on 22 December 2026.

## Original menu and where each item went

| Original (RO / EN) | Here |
| --- | --- |
| Sufragerie / Living room: Scurtă poveste / Brief introduction | `/scurta-poveste`, `/en/brief-introduction` |
| Sufragerie / Living room: Locuitori / Inhabitants | `/locuitori`, `/en/inhabitants` |
| Bucătărie / Kitchen: Traduceri / Translation | `/traduceri`, `/en/translation` |
| Bucătărie / Kitchen: Interpretare / Interpreting | `/interpretare`, `/en/interpreting` |
| Bucătărie / Kitchen: Cămară / Pantry | `/camara`, `/en/pantry` (DTP and notarization) |
| Bibliotecă / Library | `/biblioteca`, `/en/library` |
| Căsuță poștală / Contact | `/casuta-postala`, `/en/contact` |
| In-text link "35 de limbi" | section `#limbi` of `/traduceri`, also on the home page |
| Footer: Date identificare | `/date-identificare`, `/en/company-details` |
| Footer: Termeni și condiții | external link to the company's PDF |
| Footer: Facebook; in-text: Cafenea (blog) | external links in the footer |
| Search box | dropped: the site has nine pages per language |

The playful names of the rooms are kept; each menu item has a short plain note under it (`note` in `header.json`).

## Open placeholders

- Price list: rates come only in a quotation for each project.
- Opening hours.
- Projects and case studies for the library page, with the clients' consent.
- Team: no names or photos on the site today.
- Offices in other cities, where notarized translations are picked up.

## Differences between official pages

- Age of the company: "10 years" and "21 de ani" on undated pages. Only "din 2001" is used.
- Rush charge: 50% or 75% in one part of the terms, up to 200% in another. The site says only that a charge may apply.
- Smallest unit for simultaneous and consecutive interpreting: one day in one part of the terms, half a day in another. The site says "in general, per day or half-day".
- Interpreters: "in general 2 per event" in one part of the terms, two for each language pair at simultaneous and consecutive interpreting in another. Both are shown.
- The English identification page of the original is from 2011 and has another address, capital and accounts. `/en/company-details` uses the Romanian page, changed on 18 February 2026.
- The Romanian page lists four jobs, the English one two. The page was last changed on 9 July 2020 (`wp-json/wp/v2/pages`), so both languages say so and ask visitors to write or call first.
- The terms define a working day as at most 8 hours between 9:30 and 18:00. This is a definition in a contract, not opening hours, so it is not shown.

## Notes

- All pictures are the company's own drawings, traced to SVG, so they are changed copies and are in git (`public/desene/`). The rooms were 350 px wide JPEGs with a soft shadow in the shape of the house.
  Taking the lightest pixel of the six pictures at each point gives that shadow alone; each picture divided by it gives clean lines for `potrace`. The outline of the shadow became the white shape around each room.
- The house comes from a 4217 px picture on the same website. The logo is traced from the 240 px PNG, enlarged 16 times; the red dot and the ® are redrawn as shapes.
- An IBAN of Banca Transilvania may end in "XX". Check it with mod 97 before calling it incomplete.
- Two languages: root layouts in `(ro)` and `(en)`, `pair` in every page file joins the translations, `LangSwitch` leads to the same page.
- `serve.mjs` on a guessed port tested another site: ask the system for a free port and look at the page title.
- Code started from the `ecofresh` branch; the blocks are in one file, `src/blocks/blocks.tsx`.
