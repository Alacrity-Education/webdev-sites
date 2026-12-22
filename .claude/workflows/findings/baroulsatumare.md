# baroulsatumare

Redesign prototype for Baroul Satu Mare. Official site: https://www.baroulsm.ro/ , read on 22 December 2026.

## Sister site for another bar

All facts that belong to this bar are in `content/globals/bar.json`: name, official address, contact, hours,
council, insurance house, lawyers' lists with their date, duty rosters by month, announcements (`news`), decisions,
accounts, forms and archive (`documents`), date of the last check.
Pages, menu and footer hold no copies: they use tokens such as `{{name}}` or `{{contact.phone}}`, filled in by
`src/data/site.ts` (an unknown token stops the build), or blocks that read the file (`contact`, `board`,
`register`, `duty`).

A token alone in a string, such as `"items": "{{documents.forms}}"`, stands for the whole list.

For another bar: replace `bar.json` and the two brand colours at the top of `globals.css`, then read the page texts
(congresses, links to the old site's pages, placeholders) against that bar's own website. The drawing (lawyer's robe) is not specific to one bar.

To add a month of duty rosters, add an entry to `duty.months`. The page puts the current month first by itself
and says so when the current month is missing.

## Original menu and where each item went

The original menu is flat, so this one is too.

| Original | Here |
| --- | --- |
| Prima pagina | the name at the left of the bar, and the footer |
| Anunturi | `/anunturi`: announcements of 2025 and 2026 from the original home page, by exam session; older ones linked |
| Conducerea Baroului | `/conducerea-baroului` |
| Tabloul avocatilor | `/tabloul-avocatilor` |
| Oficii | `/oficii`: December 2026 and January 2027; earlier months linked |
| Congrese | `/congrese` |
| Contact | `/contact` |
| Box: Curatori Speciali | `/oficii#curatori` |
| Box: Casa de asigurari | `/conducerea-baroului#casa-de-asigurari` |
| Box: Documente-utile | `/documente-utile`, also in the menu; the 2016 list is on `/tabloul-avocatilor` |
| Box: Oferta master | `/documente-utile`, section Arhivă |

## Open placeholders

- weekdays of the 07:30-15:30 schedule
- list of special curators and address of the national legal aid register
- how to ask for legal aid, and the contact person
- insurance house: address, phone, hours, contributions, forms
- fees and bank accounts in force
- exam calendar and fee for 2027
- texts of the 2008 congress decisions, and newer congresses

## For the next site

- `robots.txt` closes `/images/` and `/media/`. Documents there are linked by the address found in the page and were
  not opened, so nothing on this site describes their content beyond the title and file name. Do not request them in a link check.
- Council and insurance house members are undated at the source; the page says when it was read.
- The October-December 2026 roster is taken to be the one for Carei because the same title carries that name in November.
- Cuprum has no ș or ț (browsers silently use another font for those letters). Fira Sans Condensed has both.
