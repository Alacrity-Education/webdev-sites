# cejalbaiulia: Camera Executorilor Judecătorești de pe lângă Curtea de Apel Alba Iulia

Source: https://www.cejalbaiulia.ro/, read on 22 December 2026. `robots.txt` closes only `/wp-admin/`.
No terms page; the footer has a plain copyright line. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Contact | `/contact`, with the sidebar's „Adrese utile” |
| Conducere | `/conducere` |
| Tablou Executori: Alba, Sibiu, Hunedoara | `/executori`, `/executori/alba`, `/executori/sibiu`, `/executori/hunedoara` |
| Anunturi | `/anunturi`; texts and PDFs are linked |
| Evenimente | `/evenimente`; the 2013 letters filed there are in their own list |
| Pagina colegilor | external link (members only) |
| Legislatie: Lege, Statut, Regulament, Documente | `/legislatie`, one section each; „Plângeri” added to the group |
| Home boxes: Despre noi, Cauta executori dupa nume, Societati in insolventa | `/despre-noi`, the search on the front page, a link under „Adrese utile” |
| Home box: Program legislativ | the legislation portal of the Ministry of Justice, on `/legislatie` |
| „Adrese utile”: electronic register of enforcement sales | not linked: the address showed only an "under construction" page on 22 December 2026; check again |

## Register of bailiffs

- `content/globals/executori.json`: 68 entries, 52 without a mention and 16 with one (suspended, ended, deceased, associated elsewhere).
- The register prints no date. The dates shown are the last change of each official page, from the official sitemap: Alba 31.08.2026, Sibiu 27.10.2026, Hunedoara 04.05.2026.
- People with a mention are listed apart, without contact details.
- Two people are entered in two counties, so the site counts entries, not people.
- Names keep the official spelling. Diacritics were added only where another page of the chamber writes them; street names were given diacritics.
- Where the leadership page and the register give different office details, the register is used because it is newer.

## Open placeholders

- Office hours and audience hours.
- How to file a complaint with the chamber: steps, form, address.
- Current versions of the law, regulation, statute and fee order. The published ones are from 2006 to 2016 and are shown with their dates.
- Term of the elected bodies; current number of offices.
- Whether an upcoming event exists: none was published on the date above.

## For the next site

- A register without a printed date: `/wp-sitemap-posts-page-1.xml` gives the last change of each page.
- Parse phone numbers and addresses by script and assert that every number survives the clean-up; do not retype them.
- `magick A B mask -composite` can apply the mask the other way round. Put the mask in the alpha channel first and compare one pixel with the original.
- `display: none` on a `<br>` joins the two words around it. Put a space before the `<br>`.
