# infraplan

Prototype for https://infraplan.ro/ (Infra Plan S.R.L., gas, water, sewage and heating installations, București). Read on 22 December 2026.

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

- Address: Str. Jiului nr. 143, sector 1, from the contact page.
- The map link is a search for the written address and says so.
- Every place that states the 24h/7z call-out service asks visitors to confirm it by phone.
- `/despre` gives the dates written on the ANRE authorisations and ISO certificates; the home page does not mention them.
- Clients are headed "de-a lungul anilor", without GDF Suez and Bricostore. The works in the portfolio keep their beneficiaries.
- "Guvernul României" is a name in the client list; the coat of arms is not shown.

## Questions for the firm

- Is the 24h/7z call-out service offered, and on which number?
- What are the area, response time and price of call-outs?
- Which clients may be named today?
- Which ANRE authorisations and ISO certificates are in force?
- Which opening hours does the office keep, and what are the prices?
- Can the firm check the place names in the list of works?
- Can the firm send photos of its own works and the years of the works? A marker stands at the end of `/portofoliu`; the first screen is a drawing made for this site.

## For the next site

- A small logo made of circles and plain letters is quicker to redraw than to trace: `potrace` gave wobbly edges at 145 px, while arcs through three measured points and letters fitted to their measured boxes matched it.
- A drawing whose ground runs across the whole screen: put it in the right-hand column with `overflow: visible`, draw the ground from -4000 to 4000, and give the text column a bottom padding in % equal to the depth of the ground. Then nothing overlaps at any width.
- `?cauta=` in the address fills in the search, so the client page can link to its own works.
