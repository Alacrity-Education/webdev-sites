# airsystems

Source: https://www.airsystems.ro/ (Romanian only, 34 pages).

## Menu

The original bar has eight items. Produse is a page with 25 kinds of equipment in two columns; here it is a dropdown with the same
labels, under six headings that follow nearly the same order. The headings are ours.

| Original | Here |
| --- | --- |
| Home | `/`: drawing of a building with links to the products, search, product lists, services, suppliers, references, addresses |
| Furnizori | `/furnizori`, one section per supplier (`#france-air`, `#minib`, `#carel`, `#loran`, `#hk-instruments`, `#silentio`, `#wraptec`) |
| Produse | `/produse`, search and tiles |
| Its 25 pages | `/produse/<same name>`; the tabs of each page became sections with an anchor |
| Jacketing: instalare, fișe tehnice, certificate | `/produse/jacketing-hvac#instalare`, `#fise-tehnice`, `#certificate` |
| Software | `/software`; the registration form is linked |
| Servicii | `/servicii` |
| Documentație | `/documentatie`; the registration form is linked |
| Referințe | `/referinte`, grouped by kind of building |
| Contact | `/contact`, the highlighted button; the form is linked |

## Choices

- Data sheets are linked where the firm keeps them, about 600 files. The sheets of France Air are from its 2014 catalogue and in
  French, so every page with them says so and asks visitors to confirm important data.
- Short notes under a model ("Regulator VAV") come from the product pages and the data sheets. The sheet decides which kind of coil a model has: SYSTAIR EF is a chilled-water coil.
- DEFUMAIR XR has no airflow figure; visitors are sent to the data sheet or to the firm.
- Capacities and uses of the Carel humidifiers are condensed from the firm's own descriptions into one note per model.
- The "for distributors" text comes from the company presentation on the original Home page.
- One photo per section, linked. The logo is redrawn as SVG from the firm's own artwork.
- Colours from the logo: blue, and red only for the main button and for warm or extracted air in the drawing.
- Figures on deliveries (300 products in stock, 10 000 under two weeks) stand with a request to confirm by phone.

## Questions for the firm

- Opening hours of the offices and of the depot?
- Date, place and price of the next c.suite course?
- How many people work at the firm?
- Is there a price list or a minimum order, and where do you deliver?
- Which France Air sheets and which catalogue should the site link to?
- Which building is in the photo of the contact page? From which years are the references?
- Which data sheets should be added, and what is the airflow range of DEFUMAIR XR?

## For the next site

- Pages made with Adobe Muse: tabs are `TabbedPanelsWidget`, accordions `AccordionPanel`; the n-th content panel belongs to the n-th
  tab. Text is often a picture whose `alt` holds all of it.
- `src/components/ModelSearch.tsx` with `src/app/catalog.json/route.ts`: search over many models without putting the list in every page.
  It ignores spaces and punctuation, so "gfc1021" finds GFC 10/21.
- `src/components/Building.tsx`: links placed over an SVG on wide screens, numbers and a list on phones, from one list in the page.
