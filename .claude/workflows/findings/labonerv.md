# labonerv

Official website: https://labonerv.ro/ (read 23 December 2026, Romanian only). Medical laboratory and neurology practice, Târgu Jiu.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Echipament | `/laborator#echipament`, with a link to the list on the official site |
| Noutăți | `/analize#noutati` |
| Oferte | `/analize`, prices at `/analize#oferta` with a link to the 2021 offer |
| Galerie foto | `/laborator#galerie` |
| Forum | left out |
| Chestionar de evaluare | `/laborator#chestionar`; the form opens on the official site |
| Angajați | `/laborator#angajati` |
| Contact | `/contact` |
| Rezultate online | `/rezultate`, the highlighted button; opens the laboratory's results service |
| Altele: Manual de recoltare | `/pregatire` (rules from the page "Pregătirea pacientului"); the 2008 presentation is linked at `/pregatire#manual` |
| Altele: Despre analizele medicale | `/despre-analize`: 63 names, each linked to its explanation on the official site |
| Altele: Laboratoare subcontractate | `/analize#subcontractate` |

New in the menu: `/neurologie`, from the front page and the contact page.

## Questions for the owner

- Which price list applies now?
- Is the thyroid hormone offer still valid, and at which price?
- Accreditation certificate: number, issuing body, standard edition, validity and the tests it covers?
- Neurology: how are appointments made, on which number, what do consultations cost, is there a contract with CASJ Gorj?
- Which opening hours apply during holidays?
- How do patients receive their password for online results?
- An e-mail address for the public?
- Is the staff list up to date, and how is Dr. Enoiu's first name spelled?
- Is there an explanation for Transferină that we can link? It is not in our list yet.
- Which sampling instructions should patients follow at home?

## Choices

- Names of doctors are written as on the front page of the official site.
- The hours carry a request to phone first. There is no "open now" mark.
- The laboratory's mobile number stands with the laboratory; the general number stands with neurology, labelled only "Telefon".
- Six gallery photos are linked. The share image is a changed copy of one of them.
- The logo was traced from the results service's logo; its first letter is the only decoration.

## For the next site

- Code from armedica, made smaller: `src/data/site.ts` stops the build at a link that leads nowhere instead of hiding it.
- `**` and `[label](address)` in texts: an address like `tel:0253 224 951` contains spaces, so the pattern in `Md.tsx` allows them after `tel:`.
- A photo saved as a small-palette PNG looks dithered; use JPEG for `og` images with a photo.
- Check that the port is free and the page title is right before taking screenshots.
