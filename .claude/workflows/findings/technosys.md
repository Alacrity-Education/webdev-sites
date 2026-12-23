# technosys

Source: https://technosys.ro/ (home, Contact, CCTV and Links pages). Language: English, as on the source.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Events: BSDA, EXPOMIL, RSF, TIB-EEE EXPO | dropdown to `/about#events`, `#bsda`, `#expomil`, `#rsf`, `#tib-eee-expo` |
| Products: Perimeter Security Systems, Night Vision, Access Control, CCTV, Signal & Data Transmission, Power Supplies | dropdown to `/products` and one card for each group |
| CCTV: Telemetry, Lenses, IP Solutions | list in the CCTV card, with "High definition IP cameras" from the front page |
| Training | `/about#training` |
| About us | `/about` |
| Contact | `/contact`; the message form stays on technosys.ro and is linked |
| Links: ARTS, Romanian Security Fair | dropdown with the two external links |

## Decisions

- No photo is linked. The first picture is our own drawing (`src/components/Scene.tsx`): six cells that join into
  one scene on the front page and stand alone on the product cards.
- The company uses its name as text, so the logo is a wordmark. Dark green and orange are our choice.
- Services are named with the company's own words: sales and distribution support, design assistance, technical
  support, system commissioning.
- Certifications are shown with a request to ask for the current certificates.
- The map link opens the street, not the number.

## Placeholders

- Models, brands and data sheets for each product group (`/products`)
- Training topics, dates and participants; event dates and details (`/about`)
- Opening hours (`/contact`)

## Questions for the company

- Which products and brands do you offer in each group?
- Is training offered, and to whom?
- Which certificates are in force, and until when?
- Which events do you attend next?
- What are the opening hours?
- Which photos, logo and colours should the site use?

## For the next site

- A drawing cut into equal cells needs no picture for phones: the grid goes from six columns to two, and lines that
  cross a cell's edge still meet. Give each SVG `overflow: visible` and draw shared lines five units past the edge (one unit left hairline gaps at some widths).
- `border-image: conic-gradient(<colour> 0 0) fill 0 // 0 0 0 100vw` paints a flat area from a cell to the edge of the screen.
