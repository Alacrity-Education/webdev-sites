# grigman: GRIGMAN Spedition, Arbore, Suceava

Sources: the firm's own pages on grigman.ro (home, contact, products.html, about.html, produse_si_servicii.html, photo album), read on 23 December 2026. No `robots.txt` rules, no terms page. Language: Romanian.

## Menu

The firm's menu is flat, with six items. Labels and order are kept.

| Original | Here |
| --- | --- |
| Home | `/` |
| Contact | `/contact` |
| Localizare | `/localizare` |
| Parteneri | `/parteneri` |
| Produse și servicii | `/produse-si-servicii` |
| Galerie foto | `/galerie-foto` |

## Decisions

- Photos, partner logos and the firm's logo are converted or cropped copies. Left out: one photo with a person in the cab, the three logo pictures and one small montage from the album.
- Photos 1 and 33 are cropped to the firm's flags and to the lettering on its trailer.
- Partner list, photos and "10 ani de experiență" are shown with their year, 2012.
- The list "Ce să ne spuneți" and the prepared e-mail are our proposal: ordinary questions for a transport request.
- Colours: blue and red from the logo. Motif: the double line from the logo and from the cab doors, `Livery` in `src/components/Bits.tsx`.
- The page `/localizare` has a simple distance line, not a map; no exact position is published.

## Placeholders

- Contact: opening hours.
- Produse și servicii: number of trucks, trailer types, load capacity, countries served.

## Questions for the owner

- Are both phone numbers, the fax and the e-mail address current?
- How many trucks and which trailers are in the fleet today? Is transport in tankers offered?
- Which partners should be listed now?
- How many years of experience should be shown?
- Are there newer or larger photos?

## For the next site

- Title over the photo's own sky: crop so that the sky is above the subject, add a dark gradient, and below 1200 px put the text above the picture on the same sky colour.
- Photos of 1024 px are enough for a full-width first screen if they are enlarged once (Lanczos, light sharpening).
- A gallery whose groups all have a multiple of four photos has no empty places at four or two columns.
- `overflow: visible` on an SVG with a long line gives a full-width line whose bend stays at one distance from the right edge; clip it with `overflow-x: clip` on the parent.
- Public Overpass servers did not answer on that day.
