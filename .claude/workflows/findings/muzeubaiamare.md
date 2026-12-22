# muzeubaiamare

Source: https://www.muzeubaiamare.ro/ (WordPress, Romanian only). `robots.txt` closes only `/wp-admin/`. No terms page or reuse notice. Read on 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | the logo, `/` |
| Despre Noi | `/despre-noi`, first in its group |
| – Organizare | `/despre-noi/organizare` |
| – Informații de interes public | official page, marked as external |
| Expoziții | `/expozitii`, first in its group |
| – Permanente, Temporare, Arhiva | `/expozitii/permanente`, `/temporare`, `/arhiva` |
| Bastionul Măcelarilor | `/bastionul-macelarilor` |
| Evenimente | `/evenimente` |
| Publicații | `/publicatii`, first in its group |
| – five series | `/publicatii/<series>` |
| Case Memoriale | `/case-memoriale` |
| Informații utile | `/informatii-utile`, the header button |

Added to the menu because the original pages link to them from their text: archaeological research, historical research, library, and the series "Studii și comunicări științifice".

## Placeholders for the museum

- Reopening date; opening hours for the winter holidays 2026-2027.
- The exhibition now open at the Bastion.
- Șișești and Moisei: hours, address, phone, description.
- Băsești: phone, last entry at weekends.
- Whether the library's reading room receives readers during the works.
- Text and photos for three permanent exhibitions.
- Downloads for Marmatia 13, 14 and 15, and the cover of 7/1.

## Official pages that disagree

- Refining installation: 1926–1967 (museum page, exhibition page) or from 1923 (another article). The site uses 1926–1967.
- Weapons exhibition: 15th–19th century (list of January 2026) or 14th–19th (article of 2023). Both are shown.
- The Bastion's hours: Tuesday–Sunday 9–16 (November 2026). Older articles give weekday hours.
- "Piața Izvoare" on the hours page, "Piața Izvoarelor" in articles.
- Tariffs are not tied to a location. The page says so.

## For the next site

- WordPress category lists: `/wp-json/wp/v2/posts?categories=<id>` gives every publication with price, cover and PDF in one request.
- PDF sizes come from a `HEAD` request (`content-length`); the site shows them beside each download.
- For a venue that is closed, put the notice above the header in the layout, and keep "open now" for the place that is really open. 24 and 31 December are not legal holidays: `OpenNow` here asks visitors to call on those days too.
- A square photo beside the text shows a tower whole; a wide crop cut off its roof.
- A `white-space: nowrap` on table figures ("aproximativ 1.500 de piese") widened one page at 320 px only. Measure every page at 320 px, not just the home page.
