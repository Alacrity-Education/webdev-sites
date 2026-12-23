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
- German is left out: the original has photos in it, but no text.

## Placeholders

- Contact page: opening hours, delivery, whether the company lays the stone, current prices, tax and trade register numbers.
- Products: unit of the cobble and kerb sizes, sizes of the mixed cut stone, everything about river stone and sliced brick except the name and photos.
- References: place and year of the work.

## Sources that differ

- Length of the cut stone: 10–30 cm on the product pages, 10–50 cm on the Romanian offer poster. The products page uses 10–30; the offer page shows both.
- The only price (70–90 RON per m²) is from an autumn promotion dated 2017. It is on the offer page only, with its year and a request to phone first.
- Cobble and kerb sizes are published only on the Hungarian product page, without a unit. They are copied that way.
- Cobble colours: "brown to greyish green" in Romanian and English, four colours in Hungarian. Each language keeps its own.
- Retaining walls and the frost-resistant adhesive for cut stone, and reusing cobbles, are not in the Romanian text. They come from the Hungarian and English pages.
- "SRL" does not appear on the site; the Hungarian pages say "kft", the same legal form.

## Choices

- Large photos and the viewer link to the company's files. Grids use our 720 px WebP copies in `public/images/`, named after the photo, because the originals are 400 to 800 KB each.
- Some photos carry the company's logo or a frame. Clean versions were used where they exist.
- The references page shows every different view from the official gallery, plus product photos. Colour variants, near-duplicates and one collage are left out.
- Photos have no captions on the official site, so the alt texts describe only what is seen.
- The four stones on the home page are drawn, not samples; the text says so.

## For the next site

- Three languages: a list instead of a switch, `alt` as an object per language, and one content script that writes all languages from one layout keep the pages equal.
- Link the official pages with `http://` and the photos and logo with `https://`.
- Romanian counts from 20 up take "de": "8 fotografii", "24 de fotografii". Text with a number filled in by code needs this rule.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/pages/en/offer.json`
  - The offer published by the company is from 2017. Call first to learn today's price.
  - 10–50 cm on the poster, 10–30 cm on the product page
  - The poster does not say whether the price includes VAT or how long it was valid. Confirm the price and the length by phone.
- `content/pages/en/products.json`
  - Cut, rough and hewn andesite, river stone and sliced brick. The sizes are those published by the company.
- `content/pages/hu/akcio.json`
  - 10–50 cm a román plakáton, 10–30 cm a termék oldalán
  - A plakát nem írja, hogy az ár tartalmazza-e az áfát, és azt sem, meddig volt érvényes. Az árat és a hosszúságot egyeztesse telefonon.
- `content/pages/ro/home.json`
  - Firma dă aceste culori pentru piatra tăiată, de placat, asortată și de alei. Piatra cubică variază între maroniu și gri verzui.
- `content/pages/ro/oferte.json`
  - Oferta publicată de firmă este din 2017. Sunați înainte ca să aflați prețul de azi.
  - 10–50 cm pe afiș, 10–30 cm pe pagina produsului
  - Afișul nu spune dacă prețul include TVA și nici până când a fost valabil. Confirmați prețul și lungimea la telefon.
- `content/pages/ro/produse.json`
  - Andezit tăiat, brut sau cioplit, piatră de râu și cărămidă feliată. Dimensiunile sunt cele publicate de firmă.
