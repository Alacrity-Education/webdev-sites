# depozitlemnscandinav

Redesign prototype for Depozit Lemn Scandinav SRL, sauna builder and timber depot, Oradea. Source: https://depozit-lemn-scandinav.ro/ (Romanian; one presentation page each in Hungarian and German, linked in the footer). Pages read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Logo (home) | `/` |
| Despre noi | `/despre-noi`, in a dropdown with `/servicii` (Servicii was in the original footer) |
| Saune (12 categories) | `/saune` shows the same 12 in the same order; they lead to seven pages. Stoves, infrared radiators and control panels share `/saune/sobe-si-panouri-de-comanda`; doors, accessories and oils share `/saune/usi-si-accesorii` |
| Produse (15 categories) | `/produse`; the sauna categories link to the pages above, stairs and chimneys are sections of `/produse`, profiles are a section of `/produse/lambriuri` |
| Punct de lucru | `/punct-de-lucru`, with a map drawn from OpenStreetMap |
| Contact | `/contact`; the form is linked, not copied |
| Referințe (4 galleries) | `/referinte` and one page for each gallery, all 23 + 4 + 11 works kept in order |
| Oferte speciale (banner) | models: `/saune/saune-finlandeze-infracabine-combicabine#modele`; salt: `/saune/cabine-saline`; door: `/saune/usi-si-accesorii#usi` |
| Product pages | rows with sizes on the category pages |
| Etica ședințelor de saună, Beneficiile ședințelor de saună | links to the firm's pages |

## Questions for the firm

- Which opening hours, prices and phone number should visitors use first?
- How many saunas have been built up to now? The site shows the figure for the first nine years.
- Company registration data for the contact page?
- Is the showroom with the three modular models open, and at the same address?
- Volume range of the Narvi 22 NM stove; sizes of the ash decking; which larch sizes are in stock?
- Larger photos and a vector logo?

## Notes

- Health statements about saunas and salt are not repeated.
- The elk of the logo was traced with potrace from the published logo (16 times enlarged, blurred, threshold).
- Photos are at most 800 px wide, so none runs across the page. All are linked; about 190 of them. Only the share picture holds a changed copy.
- The slats beside the first photo come from a sauna bench; they are used once.
- Code started from the `arnold` branch. New blocks: `Specs` (name, size, note; stacks on phones), `Projects` (index and one gallery for each work, the rest of a long set behind a button), `Steps`, `Map`.
- `joined()` in `Md.tsx` also keeps sizes and units on one line ("45 × 90 mm").
- Photos beside a brand name show that brand: the SAWO card uses the modular sauna with the SAWO stove; most reference photos show Harvia stoves.
- When `overpass-api.de` does not answer, `maps.mail.ru/osm/tools/overpass` serves the same OpenStreetMap data.
