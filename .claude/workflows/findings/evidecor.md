# evidecor

Redesign proposal for EVIDECOR Company SRL (Giarmata, Timiș), https://www.evidecor.ro/. Romanian and English.

## What was read, 22 December 2026

`robots.txt` allows all robots (only `/wp-admin/` and `/wp-includes/` are closed). The footer has a plain copyright line; no terms page is in the menu.
Read: home, Contact, Referințe, Despre noi, Decorațiuni and its seven product pages.
Not read yet: every other page, the language versions, the cookie page, the stylesheet with the logo, the colour list (PDF). Photo addresses come from the pages; the photos themselves were not opened, so check each one before a presentation.
Texts for the pages not read come only from menu labels, page addresses, the contact page and the references page. The yellow boxes say that those official pages have not been carried over yet: they may well hold the missing data.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Decorațiuni: coloured, LUX and natural sand; coloured, natural and exotic stones | `/decoratiuni` and one page each |
| Decorațiuni: Tablouri din nisip, Videoclipuri | `/decoratiuni#tablouri`, `#filme` |
| Acvaristică (5 items) | `/acvaristica`, one row each |
| Sport (2) | `/sport` |
| Peisagistică (3), Mozaic de marmură albă | `/peisagistica`; Mozaic also in `/alte-produse` |
| Tencuială mozaicată (4), Pardoseli sintetice (3), Elicopterizare (2), Covoare din piatră | `/tencuieli-si-pardoseli` |
| Hidroquart, Nisip de scrumieră, Nisip cuarțos, Ambalaje | `/alte-produse` |
| Contact, Referințe, Despre noi | "Firma" group |
| Parteneri, Suport tehnic, Politica cookie, Galerie imagini, Galerie video | "Firma" group, external links |

Fourteen product groups became six by use, plus "Firma". `/produse` compares the products in one table.

## Languages

The original menu links Romanian, English, German, Hungarian, Italian, Serbian, French and Spanish, each on its own subdomain.
Only Romanian and English are kept here. The other versions were not opened, so what they hold is **not known yet**.
The English text here is our translation of the Romanian pages, not the company's own English text.

## Open placeholders

- Grain sizes, colours, packing and consumption for aquariums, turf, landscaping, plasters, floors and the "other products" (marked on the pages).
- Opening hours: not on the contact page.
- The company's logo: the header uses the name and a simple drawing of sand layers. The brand blue is our choice too.
- Swatch colours are approximate, behind the company's own sample photos.

## Where the pages differ

- Basic sand range: "12 colours" and 12 samples, but 11 names in the text. The page shows the 12 samples by their own titles.
- Coloured stones: "18 colours", 19 pictures in the gallery (the last is natural white).
- "First" producer on the home page, "only" producer on two others. Only "first" is used, as the company's own statement.
- The references page gives 1,000,000 m² beside "over 14 years of activity", undated. Shown as undated.
- Artists' names and private e-mail addresses on the sand picture page are left out, as is the claim about allergies.

- White sand for cichlids: the same picture is titled 0,4–0,9 mm and 0,5–1,0 mm. Both are shown.
- "Over 50 colours" is said of sand, quartz and stones together, but the coloured stones page gives at most 18. The home page says both.

## For the next site

- Content is made of `content/products/` and `content/pages/`, each text as `{"ro": "...", "en": "..."}`. One file holds both languages, so the switch and the pairs of addresses need no table.
- `src/components/Img.tsx`: a linked photo that does not load takes its caption away, and an empty gallery hides its section.
- The offer form writes a message for the visitor's own e-mail program (`mailto:`) and sends nothing. Product pages fill in the product with `?p=<id>`.
- Seven groups, a language switch and a button need 1380 px for the menu bar.
