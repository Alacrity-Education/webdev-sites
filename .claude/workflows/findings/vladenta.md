# vladenta (Vladenta, dental laboratory, Craiova)

Source: https://vladenta.ro/, read on 23 December 2026. Romanian only.

## Original menu and where each item went

The menu is flat, so it stays flat, in the same order.

| Original | Here |
| --- | --- |
| Prima pagină | `/` |
| Oferta de lucrări (table of works and terms, then three descriptions) | `/oferta-de-lucrari`, with `#termene`, `#prettau-zirconia`, `#ceramica`, `#combinate` |
| Materiale | `/materiale`, one anchor for each of the eight materials |
| Informații de contact | `/informatii-de-contact` |
| Album foto | `/album-foto`: the laboratory's photos from its other pages, in three groups |

The line of works and the line of values beside every page are on the home page and in the footer.

## Content decisions

- Texts are the laboratory's own. Superlatives and promises about the result are left out; statements about the material's tolerance stand only on `/materiale`, in the laboratory's words.
- Terms are in working days. In the original table one cell (7 or 9 days) covers all ten fixed works of zirconia, ceramic and composite; "3 zile" covers DCR/RCR of CrNi and both splints.
- The stages of combined and mobile works have a term each; no total is computed.
- Each place that shows terms or opening hours asks visitors to phone first.
- Bridges: "up to 14 elements".
- The address and postal code are as published. OpenStreetMap has the street without number 3, so the map link says that it searches for the street.
- Colours: dark green, from the original menu. The name is set in type.
- The producer's website (zirkonzahn.com) refuses robots: plain link to the home page, not opened.

## Questions for the laboratory

- What are the prices?
- What must come with an impression, and how is the courier called?

## For the next site

- `src/components/Days.tsx`: a term drawn as one cell for each working day, with its phases, and a list of stages.
- `src/components/Figure.tsx` with `photos.json`: every linked photo in one file, never shown larger than it is. `crop` cuts white margins inside a file without a copy in git.
- Small photos (180 px wide) work as thumbnails in a list of services; as cards they would be enlarged.
- `large` on an album group sets four small photos beside a large one; on phones small photos stand two in a row.
