# tumaco

Redesign prototype for S.C. TUMACO IMPEX S.R.L., civil works, paving and equipment rental, Bucharest.
Source: https://tumaco.ro/ (Romanian only), read on 22 December 2026. `robots.txt` does not exist (404), no terms page, no copyright notice.
No page carries a date, so everything that changes with time is shown with a request to phone first.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`: equipment for rent, works, warranty and discount, contact |
| Despre noi | `/despre-noi` |
| Lucrari, with the tabs Platforme, Canalizare, Civile | dropdown "Lucrări": `/lucrari`, `#platforme`, `#canalizare`, `#civile` |
| Servicii | `/servicii` |
| Noutati (the texts "Garantie" and "Reducere") | `/noutati`, `#garantie`, `#reducere` |
| Contact | `/contact` |

## Open placeholders

- Opening hours and a contact person for offers (`/contact`).
- Rental prices and conditions; which machines are available today (`/servicii`).
- Year, place, size and client of each work, larger photos (`/lucrari`).
- Today's number of employees (the site says 40 on average), permits and certificates, founding year (`/despre-noi`).
- Length of the warranty, name of the quality system, the letters of recommendation (`/noutati`).

## Notes

- The photos are 290 px wide, without captions. They stay near that size, and nothing ties a photo to a named work.
- The names under the three kinds of works overlap, so the home page lists each name once, with its kinds in columns (`Works` block).
- The site prints "C.F.R 5538346"; here it is "Cod fiscal: R 5538346". "Bulldozer" is written "Buldozer".
- The first screen is a drawing, because no published photo is large enough. The pavers come from the picture behind the
  company's name; the same shape marks the lists, the logo and the edge of the footer. Coral is never used for text (contrast).
- The drawing was generated: Z-shaped pavers over two columns, with every second row moved by one column and mirrored, always interlock.
- Code started from the `arnold` branch. New blocks: `Beside` (list with small photos), `Works`, `Pair`, `Source`. Menu breakpoint 1100 px.
- Anchors on headings without section padding above them (`.pair > [id]`) need their own `scroll-margin-top`; otherwise the heading touches the sticky header.
