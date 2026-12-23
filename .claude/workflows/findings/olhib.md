# olhib (OLHIB SRL, bazalt, Racoș)

Source: https://www.olhib.ro/ro/ , read on 22 December 2026.

## Original menu and where each item went

Flat menu, no dropdowns, so ours is flat too.

| Original | Here |
| --- | --- |
| Intro | `/` (text about the firm: section "Despre firmă") |
| Istoric | `/istoric` |
| Producție | `/productie` |
| Servicii | `/servicii` |
| Galerie | `/galerie` |
| Lucrări de referință | `/lucrari-de-referinta` |
| Contact | `/contact`, highlighted button |
| Side box: Caracteristicile bazaltului | `/caracteristici-bazalt`, linked from the home page and the footer |
| Side boxes: ISO 9001, Furnizor feroviar | `/caracteristici-bazalt#certificate`, with the validity dates and the PDFs on the official site |
| Footer: ANPC | footer |
| Contact form | link to the form on the official site |

Romanian only.

The front page asks visitors to request the certificates from the firm. `/caracteristici-bazalt` shows two certificates with their dates.

## Questions for the firm

- What are the opening and loading hours, prices, transport and minimum quantity?
- Which certificates, authorisations (also railway) and declarations of performance are in force?
- What are the third side of the 8×8 sett, the length of the 20×25 kerb and the unit of the sett and kerb sizes?
- In which year and with which products was each reference work done?
- Which test report do the basalt values come from?
- Which work does each photo show?

## For the next site

- `src/components/Drawing.tsx` draws pieces of stone in isometric view from their sizes, all at one scale. It suits any firm that sells pieces by size and has no product photos. A range of lengths is dashed.
- The front page reads its figures from the same file as the full table (`content/globals/basalt.json`), so the two cannot disagree.
- `focus` in a media file sets which part of a cropped photo stays visible.
- Photos of 650 px look sharp when the hero is split in two, with the photo at most 46rem wide.
- The ANPC website refuses automated requests, so that link has to be checked by hand.
