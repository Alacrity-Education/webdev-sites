# infraplan

Redesign of https://infraplan.ro/ (Infra Plan S.R.L., gas, water, sewage and heating installations, București). Read on 22 December 2026.
`/robots.txt` gives 404; there is no terms page, only "Copyright © S.C. Infra Plan S.R.L.".

## Original menu and where each item went

Flat, no groups. Order and labels kept.

| Original | Here |
| --- | --- |
| Acasa (`home.html`) | `/` |
| Servicii (`servicii.html`) | `/servicii`, with the equipment details from `interventii.html` |
| Clienti (`parteneri.html`) | `/clienti`: the same logos, linked from the official site, with names added |
| Despre (`despre.html`, `slideshow.html`) | `/despre`: vision, management systems, documents with their dates, organisation chart |
| Portofoliu (`portofoliu.html`) | `/portofoliu`: all 83 entries, with a search |
| Contact (`contact.html`) | `/contact` |
| Box "Interventii NON STOP" (`interventii.html`) | `/interventii`, the highlighted button in the menu |

Left out: the staff e-mail link, the visitor counter, the web designer's link, the bank accounts and the decorative stock pictures.

## Choices

- The contact page is the newest source: Str. Jiului nr. 143, sector 1. The documents of 2008 and 2009 show earlier addresses.
- The map link is a search for the written address and says so.
- Every place that states the 24h/7z call-out service asks visitors to confirm it by phone.
- All ANRE authorisations and ISO certificates shown are past the validity written on them. The page gives their dates and says so; the home page does not mention them. The policy section names no standard.
- Clients are headed "de-a lungul anilor", without GDF Suez and Bricostore. The works in the portfolio keep their beneficiaries.
- In the list of works, diacritics were added and capitals made even. "Secia Mare" is written Șeica Mare, "Fatanele" Fântânele, and "?700mm" Ø 700 mm. "Calvaser" is left as published.
- Works 17/37 and 18/38 under Proiectare are the same work for two beneficiaries, as published.
- "Guvernul României" is a name in the client list; the coat of arms is not shown.

## Questions for the firm

- Is the 24h/7z call-out service still running, and on which number?
- Which clients may be named today?

## Open placeholders

- ANRE authorisations and ISO certificates in force
- opening hours of the office
- area, response time and price of call-outs
- prices
- photos of the firm's own works and the years of the works, marked at the end of `/portofoliu` (the first screen is a drawing made for this site)

## For the next site

- A small logo made of circles and plain letters is quicker to redraw than to trace: `potrace` gave wobbly edges at 145 px, while arcs through three measured points and letters fitted to their measured boxes matched it.
- A drawing whose ground runs across the whole screen: put it in the right-hand column with `overflow: visible`, draw the ground from -4000 to 4000, and give the text column a bottom padding in % equal to the depth of the ground. Then nothing overlaps at any width.
- `?cauta=` in the address fills in the search, so the client page can link to its own works.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
