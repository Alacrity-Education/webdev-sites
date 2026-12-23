# proenerg

PROENERG SRL, Oradea: lightning protection (Prevectron), self-supporting poles, electrical panels, light fittings.
Official site: https://proenerg.ro/ (Romanian). Read on 23 December 2026.

## Original menu and where each item went

The front page leads to three product lines; the lightning-protection part has the menu.

| Original | Here |
| --- | --- |
| Producător sisteme de paratrăsnet | `/` and `/produse/paratrasnet-prevectron-3` |
| Producător aparate de iluminat | `/produse/corpuri-de-iluminat` |
| Producător tablouri electrice | `/produse/tablouri-electrice` |
| Home | `/` (logo) |
| Soluția noastră | `/solutia-noastra` |
| Proiectanți | `/proiectanti`, group "Proiectanți": support, documents, risk calculation |
| Clienți | `/clienti`: how to order, put together from the pages about the solution, for designers and about panels |
| Produse, with two pages | group "Produse": all products, Prevectron 3, poles, panels, light fittings |
| Blog, one article | `/blog` |
| Referințe | `/referinte` |
| Contact | `/contact`; the form is linked |
| Impress | `/contact#date-firma` |
| Newsletter sign-up (link on the contact page) | not carried over; see the questions |
| Calcul de risc (banner) | external link in the group "Proiectanți" |

## Sources

- Prevectron 3 models and common data: data sheets rev. 02.2015. Protection radii: leaflet of 2015, page 6.
  Checked with the relation in the data sheet, Rp = √(h(2D − h) + ΔL(2D + ΔL)): every figure from h = 5 m up agrees to 1 m.
- Panels: `/site_electrical_panels/`. Poles: `stalpi-autoportanti.html`. Address and phones: `contact.html`, `impress.html`.

## Decisions

- Colours: deep blue and pale sky blue; the dark red of the wordmark for the logo and buttons; the colours of the three division logos as marks on the product cards.
- The front page picture is cut out of the cover of the 2015 leaflet; the five model pictures are cropped from the range graphic. All other photos are linked.
- Certificates and the technical approval are listed with their validity dates and a request to phone for current ones.
- The radius picker (`src/components/RadiusPicker.tsx`) offers only heights that are in the published tables, so it never shows a computed value.

## Placeholders

- opening hours
- range of light fittings: models, photos, technical data
- photos of the workshop and of finished panels

## Questions for the company

- Which addresses apply now in Oradea and București?
- Which certificates and which technical approval are in force?
- Which Prevectron models are sold now, with what warranty? Does the 48-hour delivery apply?
- Which light fittings are made?
- When are the offices open?
- Should the site offer a newsletter sign-up?
- Which works after 2014 can be shown?

## For the next site

- `pdfimages` on a company's leaflet gave a product photo larger than any on the website. A flat-colour background can be keyed out; correct the edge pixels for the background colour, or a coloured rim stays.
- An ordered list styled with `margin: 0` lost the space under its heading, because `.stack > * + *` has the same weight. Set only `margin-bottom`.
