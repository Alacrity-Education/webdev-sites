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

## Open placeholders

- Fishing fees for 2027; fees of hunting members
- Closed-season order after 2025
- Members of the council, vice-presidents, auditors, club presidents
- Which trainee period is valid, exam fee and papers, next hunting exam

## Differences between official pages

- Number of grounds: "Fonduri gestionate" says 25 in Bacău and one in Neamț, "Informatii generale" says 26 and one. The lists have 26 in total, which is used.
- Women: the 2026 fee notice says 75% of the fee, the statute 50% above the age of 60. The notice is used for amounts, the statute is shown on its own page.
- Hunting seasons were published on 21 June 2024 without a season year; shown with that date.
- "Legislatie - Pescuit" lists OUG 23/2008, while the fishing rules of July 2025 cite Law 176/2024. Both are shown.

- Members: "Informații generale" (October 2025) says 1,100 hunters and 6,600 anglers, "Despre noi" says 1,000 and 4,000. The first is used because its list of grounds per club matches the club pages; the other figures are named in the note on `/organizare/informatii-generale`.
- Trainee period: "Informații generale" says at least 6 months, "Despre noi" at least one year, the 2022 statute gives none. Both are shown on `/vanatoare/obtinere-permis`.

## Links left out

- The YouTube address on the official site gave 404 on 22 December 2026.

## For the next site

- `src/site` comes from avpsialomita. New blocks: `activities`, `photos`, `map`, `list`, and `table` with `amounts` (sums stay beside their row on phones).
- Maps are printed sheets with wide margins: `.map img` crops to the drawing with `object-position`, the whole sheet opens on click. Look at each: the Poloboc map is a scan with other colours.
- Only the photo on the front page is a resized copy (`public/images/hranitoare-iarna-*.webp`, from the original of 6 MB) and `public/sigla.png` is cropped from the logo. Everything else is linked.
