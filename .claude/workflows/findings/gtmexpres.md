# gtmexpres (G.T.M. EXPRES S.R.L., Marginea, Suceava)

Source: https://gtm-expres.ro/.
Based on the pages Servicii, Despre noi, Carieră and Contact, and on the two films of the company.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` (Acasă) |
| Servicii | `/servicii` |
| Despre noi (page and group) | group "Despre noi"; the page is its first item, "Despre firmă", `/despre-noi` |
| – Scurt istoric | `/despre-noi#scurt-istoric`, from the presentation film |
| – Evoluția în timp, Misiune | placeholder on `/despre-noi`: which texts does the company want here? |
| Carieră | `/cariera` |
| Contact | `/contact` |

The footer names the domain of the company as plain text.

## Questions for the company

- Which opening hours apply?
- Which timber and building materials are sold, besides wood chips "de diferite calități"?
- Are there vacancies?
- What are the CUI and the trade register number?
- Is the e-mail address from the presentation film still in use? It is shown with a request to confirm it.
- Is the street number written 876Ț2 or 876T2? The site uses the first.

## Decisions

- The figures (2 chippers, 50 m³/h, 15 trucks, CMR up to 500,000 euro) come from the page Servicii. A request to phone stands beside them.
- "Eschlböck" is spelled as on the machine.
- Offers and job applications go by phone.
- Films play from the official address with `preload="none"`. Four stills from them are in `public/images/`: they show the chippers.
- Colours: near-black from the logo, red from the trucks. The three stripes of the logo appear once, on the first screen.

## For the next site

- A company film is a good source of facts and pictures. Playwright with a `<video>` and a canvas takes stills without ffmpeg.
- A one-colour logo traced with `potrace` from the flattened picture (letters as holes) works on white and, in white, on black.
