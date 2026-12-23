# higiti

Source: http://higiti.ro/ (read on 23 December 2026). Ten static pages in Romanian; the catalogue is made of six TTS pages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Intro | Acasă `/` |
| Despre Noi | `/despre-noi` |
| Produse | Produse (dropdown), "Toate produsele" `/produse` |
| Produse Nilfisk-Advance | `/produse#masini-de-spalat`, from the product list of "Despre noi" |
| Produse TTS: Cărucioare | `/produse/carucioare` |
| Produse TTS: Sisteme de cărucioare | `/produse/sisteme-de-carucioare` |
| Produse TTS: Cărucioare hoteliere | `/produse/carucioare-hoteliere` |
| Produse TTS: Sisteme de mopuri, mânere | `/produse/mopuri-si-manere` |
| Produse TTS: Coşuri, cărucioare ptr reziduuri | `/produse/cosuri-si-reziduuri` |
| Produse TTS: Ustensile pentru geamuri | `/produse/ustensile-pentru-geamuri` |
| Detergenţi, Pad-suri | `/produse#detergenti`, `/produse#pad-uri` |
| Service | `/service`, from the service and spare parts lines of "Despre noi" |
| Servicii | `/servicii`, the seven services of "Despre noi" |
| Contact, Adresa | `/contact` |
| TTS brochures (PDF) | linked at the end of their category |

## Content choices

- The catalogue has 734 article numbers. Articles that differ only in colour, volume or size share one card (about 400 cards); every article keeps its number, and the search finds it.
- Diacritics were added by a word list; units are shortened (120 l, 60 °C). Two articles with the same text and different photos stay on separate cards.
- "RILSAN", "BLIK" and "O'Key" are written one way everywhere.
- No prices, opening hours or warranty terms are published, so every page asks visitors to phone.
- The logo is redrawn as an SVG from the published picture. Photos are converted copies at their own size.

## Questions for the firm

- Which opening hours apply? What are the tax number and the trade register number?
- In which year did the firm start?
- Which brands and which TTS articles are sold today? Is there a current price list?
- Which detergents, pads and hygiene consumables are on offer?
- Are all three phone numbers in use?
- What are the conditions for free transport, warranty, rental and service contracts?
- Is there an original logo file?

## For the next site

- Long catalogues: read name, description and size from the separate lines of the cell, replace colours, volumes and sizes with marks, and group the rows whose text is then equal. The differing values become the columns of a small table.
- Look at every product photo once beside its text, on contact sheets. Articles 000261 to 000264 and 5063 have no photo of their own here.
- Rows that would look the same after grouping but have different photos must stay apart.
- Decode by the charset the page states (here ISO-8859-2, with a Romanian alphabet of ş and ţ).
- A heavy italic logo of straight letters is quicker and cleaner to redraw by coordinates over a sixfold enlargement than to trace with `potrace`.
- Leave `scroll-behavior: smooth` out on a long catalogue: a link from the search then flies over 50 screens and can stop beside its card. Lazy pictures with `width: auto` take no room until they load, which moves the target too; give them a computed width.
