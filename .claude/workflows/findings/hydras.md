# hydras

Redesign prototype for HYDRAS SRL, road haulage and paving contractor, Arad. Source: https://hydras.ro/ (Romanian).

## Original menu and where each item went

The original home page opens two sections, each with its own menu.

| Original | Here |
| --- | --- |
| Home: company data, two tiles (Construcții, Transport), history, transport text, project link | `/`: the two activities as doors, works, products, history (`/#istoric`), contact; the project in the history and the footer |
| Construcții: Produse | dropdown "Produse", first item `/produse` |
| Pavaje, Borduri, Boltari, Produse cariera / balastiera, Informatii tehnice | `/produse/pavaje`, `/borduri`, `/boltari`, `/cariera-balastiera`, `/informatii-tehnice` |
| Construcții: Servicii, Clienti | dropdown "Construcții": `/constructii`, `/constructii/clienti` |
| Transport: Servicii, Clienti | dropdown "Transport": `/transport`, `/transport/clienti` |
| Contact (one in each section) | `/contact` |
| Project pages: Date generale, Obiective, Indicatori, Rezultate | one page, `/proiect`, with a section for each; the results are a marked placeholder |

## Placeholders

- Opening hours (contact page).
- Photos of the company's vehicles (transport page).
- Results of the project (project page).

## Questions for the firm

- Which transport services and vehicles should be shown, and how many vehicles?
- Which paving, kerb and block products can be ordered, from which manufacturer, and at what price? Should the SENINI distributorship be shown?
- Which phone number should customers call first?
- Year of each work, and which photos of works should be shown?
- Units of the dimensions of the Verona and Venezia models?
- Results of the project with SMIS code 17812?

## Decisions

- The product data come from the SENINI catalogue cards and data sheets of March 2011; the year stands in each heading, with a request to phone first.
- Transport and quarry products carry the year 2011 and a request to confirm by phone.
- Bank accounts are not shown: a customer does not need them to ask for an offer.
- The administrator's name is shown as on the firm's contact page; only the general e-mail address is used.
- The transport page and the home page use the truck of the logo instead of a photo.

## Notes

- The logo is traced from the published picture (enlarged 16 times, blue and black separated, `potrace`). `public/camion-alb.svg` is the truck without the tagline.
- Two wide photos (1000 x 300 px) are copies extracted from the banner of the paving pages. They stay inside the page width.
- Product pictures are composed from the picture in the data sheet (PDF) and the dimensioned drawing on the catalogue card. The pictures in the PDFs are CMYK: a plain conversion turns browns green and reds pink, so use a colour profile or poppler's conversion.
- Photos of works are 300 x 225 px and shown at that size, without enlargement.
- Structure started from the `arnold` branch. New blocks: `Lines`, `Photos`, `Products`, `Timeline`, `Figure`, `Call`.
