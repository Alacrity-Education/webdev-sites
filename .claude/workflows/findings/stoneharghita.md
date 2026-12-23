# stoneharghita

Stone Harghita SRL, Mădăraș (Csíkmadaras), Harghita. Romanian at `/`, Hungarian at `/hu`, English at `/en`. Official site read on 23.12.2026.

## Original menu and where each item went

The menu is flat in every language, so this one is too.

| Original (RO / HU / EN) | Here |
| --- | --- |
| Despre noi / Magunkról / About us | `/despre-noi`, `/hu/magunkrol`, `/en/about-us` |
| Despre piatră brută / A terméskőről / About Rough Stones | `/despre-piatra-bruta`, `/hu/a-termeskorol`, `/en/about-rough-stone` |
| Produsele / Termékek / Products | `/produse`, `/hu/termekek`, `/en/products` |
| the six product pages | one section each on the products page |
| Referințe / Referenciáink / Reference | `/referinte`, `/hu/referenciaink`, `/en/references` |
| Oferte / Akció / Offer (separate link in the header) | in the menu, before Contact: `/oferte`, `/hu/akcio`, `/en/offer` |
| Contact / Elérhetőség / Contact | the highlighted button |
| Ocupația noastră / Mivel foglalkozunk / What We Do (footer) | section on the "Despre noi" page |
| Message form (footer) | phone and e-mail links |
| Facebook box (footer) | link in the footer and on the contact page |

- The original English menu has the two "About" items the other way round. Here all languages use the same order.
- German is not carried over.

## Questions for the company

- Contact page: what are the opening hours, delivery, current prices, tax and trade register numbers, and does the company lay the stone?
- Products: what are the unit of the cobble and kerb sizes and the sizes of the mixed cut stone, and what else should be said about river stone and sliced brick?
- References: what are the place and year of the work?
- What is the length of the cut stone?

## Sources used

- Length of the cut stone: the products page uses 10–30 cm, from the product pages; the offer page also shows the 10–50 cm of the offer poster.
- The price of 70–90 RON per m² (autumn promotion 2017) is on the offer page only, with its year and a request to phone first.
- Cobble and kerb sizes are copied from the Hungarian product page.
- Cobble colours: "brown to greyish green" in all three languages.
- Retaining walls, the frost-resistant adhesive for cut stone and reusing cobbles come from the Hungarian and English pages.

## Choices

- Large photos and the viewer link to the company's files. Grids use our 720 px WebP copies in `public/images/`, named after the photo, because the originals are 400 to 800 KB each.
- Some photos carry the company's logo or a frame. Clean versions were used where they exist.
- The references page shows every different view from the official gallery, plus product photos. Colour variants, near-duplicates and one collage are left out.
- The alt texts describe only what is seen.
- The four stones on the home page are drawn, not samples; the text says so.

## For the next site

- Three languages: a list instead of a switch, `alt` as an object per language, and one content script that writes all languages from one layout keep the pages equal.
- Link the official pages with `http://` and the photos and logo with `https://`.
- Romanian counts from 20 up take "de": "8 fotografii", "24 de fotografii". Text with a number filled in by code needs this rule.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources stand here only (official pages read on 23 December 2026).

- `content/pages/en/products.json`
  - Cut, rough and hewn andesite, river stone and sliced brick. The sizes are those published by the company.
- `content/pages/ro/home.json`
  - Firma dă aceste culori pentru piatra tăiată, de placat, asortată și de alei. Piatra cubică variază între maroniu și gri verzui.
- `content/pages/ro/produse.json`
  - Andezit tăiat, brut sau cioplit, piatră de râu și cărămidă feliată. Dimensiunile sunt cele publicate de firmă.
