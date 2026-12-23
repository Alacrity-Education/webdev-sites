# freeenergymonitor

Redesign prototype for Free Energy Solutions, solar and wind systems, Suceava. Source: https://free-energy-monitor.com/ and its shop at http://free-energy-monitor.com/magazin/ro/. Romanian only. Name, e-mail and offer follow the shop.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Energia eoliana, Energia solara | group "Energie verde": `/energia-eoliana`, `/energia-solara` |
| Galerie foto | `/galerie-foto`, same album names |
| Contact | `/contact` |
| Side column: monitored systems | `/proiecte/sisteme-monitorizate`, equipment of each place |
| Side column: Magazin online | group "Produse": the shop's eight categories, one page each, plus the shop itself as an external link |
| Side column: Proiecte | group "Proiecte", in the same order; the two solar water heaters share one page |
| Turbina hidro, Legislatie | not rebuilt |
| Diverse: Harta potentialului eolian | `/energia-eoliana#harta` |
| Diverse: Statistica vanturilor (windfinder) | not rebuilt |
| Parteneri | vawt.ro and earth.nullschool.net under "Linkuri utile"; so is ecowindsolar.ro |
| Evenimente, Reclama, forum links | not rebuilt |
| Shop: Despre noi | `/servicii` |
| Shop: Panouri solare fotovoltaice monocristaline | `/energia-solara#monocristaline` |
| Shop: Contacteaza-ne | `/contact`, phone and e-mail |

The battery equaliser stands with the batteries, all Growatt inverters with the inverters.

## Questions for the firm

- Where can clients come, if anywhere? Fiscal code, trade register number?
- Area served, authorisations, guarantee, duration and cost of installation work?
- Delivery, payment and returns?
- Current prices and stock?
- Which systems are monitored now?
- Exact data for the Trina 425 W, Longi 495 W and Solar Fabrik 375 W panels, and pictures of the kits?

## Choices

- No prices: "Prețul se află la telefon". Orders go by phone or e-mail.
- Contact gives phone, e-mail and town. The hours are for phone calls.
- The ten monitored places are presented as past projects, with their equipment.
- Partners are named in the firm's own words.
- Products show only the data that hold for the exact model in the title.
- Permits and grid connection: visitors are asked to phone.
- Home page: a drawing of a house with a switch between ON GRID and OFF GRID (`src/components/Scheme.tsx`). The green cable of the logo is the only motif; it returns in the list of services.
- Not used: stock photos, a photo with another company's name and phone, photos with recognisable people.

## For the next site

- Links to shop pages use `http://`, linked pictures `https://`.
- Some photos carry a camera rotation mark although they are upright. Browsers turn them, and `image-orientation: none` does not work for pictures from another site: keep upright copies in `public/images/`. Check linked photos for EXIF orientation.
- Code started from the `geoconstruct` branch. New blocks: `Services`, `Kits`, `Products`, `Systems`, `Columns`. Products are one file each in `content/products/`.
