# ajvpsbacau

Source: https://ajvpsbc.ro/ (Romanian only), read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Anunturi | `/anunturi`; the fees are also on `/tarife/cotizatii-pescuit`, the closed season on `/pescuit/prohibitie` |
| Organizare: Informatii generale, Statut, Conducere, Membrii | `/organizare/...`; the statute page has the articles members look for and links to the full text |
| - Membrii: Vanatori, Pescari | two sections of `/organizare/membri`, from the statute |
| - Cluburi: Bacau, Comanesti, Onesti, Podu Turcului | `/organizare/cluburi` and one page for each club |
| Vanatoare: Perioade admise, Obtinere permis, Fonduri gestionate | `/vanatoare/...`, with one page for each of the 26 grounds (listed on the page, not in the menu) |
| - Insemnari | left out, no content published |
| Pescuit: Regulament practicare, Bazine in folosinta | `/pescuit/...`, plus Prohibiție |
| Legislatie: Vanatoare, Pescuit | `/legislatie/vanatoare`, `/legislatie/pescuit` |
| Tarife (offer for foreign hunters) | group: `/tarife/cotizatii-pescuit` and `/tarife/vanatori-straini` |
| Foto, Video | `/foto` (the page "Video" holds one photo) |
| Contact | `/contact` (header button) |

## Questions for the association

- Fishing fees for 2027; fees of hunting members?
- Closed-season order after 2025?
- Members of the council, vice-presidents, auditors, club presidents?
- Exam fee and papers, next hunting exam?
- How many hunting grounds are in Bacău and in Neamț? 26 in total are shown.
- Which fee reduction applies to women? The amounts follow the 2026 fee notice; the statute is shown on its own page.
- For which season are the hunting dates of 21 June 2024? They are shown with that date.
- Which fishing laws should be listed? OUG 23/2008 and Law 176/2024 are shown.
- How many hunters and anglers are members now? The site shows 1,100 and 6,600 (October 2025).
- How long is the trainee period? The site shows at least 6 months, with "confirmați la sediu".

## Links left out

- The link to YouTube.

## For the next site

- `src/site` comes from avpsialomita. New blocks: `activities`, `photos`, `map`, `list`, and `table` with `amounts` (sums stay beside their row on phones).
- Maps are printed sheets with wide margins: `.map img` crops to the drawing with `object-position`, the whole sheet opens on click. Look at each: the Poloboc map is a scan with other colours.
- Only the photo on the front page is a resized copy (`public/images/hranitoare-iarna-*.webp`, from the original of 6 MB) and `public/sigla.png` is cropped from the logo. Everything else is linked.
