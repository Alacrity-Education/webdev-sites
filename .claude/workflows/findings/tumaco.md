# tumaco

Redesign prototype for S.C. TUMACO IMPEX S.R.L., civil works, paving and equipment rental, Bucharest.
Source: https://tumaco.ro/ (Romanian only), read on 22 December 2026. `robots.txt` does not exist (404).
Pages ask visitors to phone first for everything that changes with time.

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
- Permits and certificates, founding year (`/despre-noi`).
- Length of the warranty, name of the quality system, the letters of recommendation (`/noutati`).

## Notes

- The photos stay near their own size (290 px) and are not tied to a named work.
- The home page lists each work once, with its kinds in columns (`Works` block).
- The tax code is written "Cod fiscal: R 5538346".
- The first screen is a drawing. The pavers come from the picture behind the company's name; the same shape marks the lists, the logo and the edge of the footer. Coral is never used for text (contrast).
- The drawing was generated: Z-shaped pavers over two columns, with every second row moved by one column and mirrored, always interlock.
- Code started from the `arnold` branch. New blocks: `Beside` (list with small photos), `Works`, `Pair`, `Source`. Menu breakpoint 1100 px.
- Anchors on headings without section padding above them (`.pair > [id]`) need their own `scroll-margin-top`; otherwise the heading touches the sticky header.

## Questions for the company

- Which machines are for rent today, and at which rates?
- Which work does each photo show?
- Which discounts and which warranty apply today?
