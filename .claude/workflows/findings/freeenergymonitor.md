# freeenergymonitor

Redesign prototype for Free Energy Solutions, solar and wind systems, Suceava. Source: https://free-energy-monitor.com/ (information pages, about 2014-2015) and its shop at http://free-energy-monitor.com/magazin/ro/ (products changed between 2020 and January 2024), read on 23 December 2026. Romanian only. `robots.txt` allows everything outside three search engines; no terms against reuse. Name, e-mail and offer follow the shop, the newer of the two.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Energia eoliana, Energia solara | group "Energie verde": `/energia-eoliana`, `/energia-solara` |
| Galerie foto | `/galerie-foto`, same album names |
| Contact | `/contact` |
| Side column: Live data | `/proiecte/sisteme-monitorizate`, equipment of each place; the data pages are not linked |
| Side column: Magazin online | group "Produse": the shop's eight categories, one page each, plus the shop itself as an external link |
| Side column: Proiecte | group "Proiecte", in the same order; the two solar water heaters share one page |
| Turbina hidro, Legislatie | left out: no text there yet |
| Diverse: Harta potentialului eolian | `/energia-eoliana#harta` |
| Diverse: Statistica vanturilor (windfinder) | left out: the external page has moved |
| Parteneri | vawt.ro and earth.nullschool.net under "Linkuri utile"; so is ecowindsolar.ro |
| Evenimente (2014, 2015), Reclama, old forum links | left out |
| Shop: Despre noi | `/servicii` |
| Shop: Panouri solare fotovoltaice monocristaline | `/energia-solara#monocristaline` |
| Shop: Contacteaza-ne | link on `/contact` |

The battery equaliser and two Growatt inverters are in no shop category: they stand with batteries and inverters.

## Open placeholders

- Confirmation of the street address, fiscal code, trade register number. The shop's store page gives an address in an apartment block, with the opening hours; the contact page links to it instead of copying it.
- Area served, authorisations, guarantee, duration and cost of installation work.
- Delivery, payment and returns.

## Sources that differ

- E-mail: the information pages and the shop give different addresses; the shop's company address is used.
- Trina 425 W: the title says 425 W, the table 395 W, and two sets of dimensions are given. Dimensions and weight are left out, and so is a data sheet for 390-405 W.
- Longi 495 W: the description and picture belong to a 440 W model. Only title and dimensions from the short text are used, no picture.
- Solar Fabrik 375 W: the table says 370 W.
- SolarEdge SE17K: the linked data sheet covers SE3K to SE10K, so it is not linked.
- K2 HangerBolt: M10x180 in the title, M10x250 in the text.
- Kit BASIC: 245 W panels in the list, 250 W in the text. Pictures of the kits carry older prices in euro and are not used.
- The kits' output is given without "per day" at the source; here too.
- Turbine diameter: 3.1 m in the gallery, 3 m in the list of monitored systems (Burdujeni).
- The page of the ON GRID kit makes a statement about permits; here visitors are asked to phone.
- The month next to a price is that of the last change of the product record.

## Notes

- Home page: a drawing of a house with a switch between ON GRID and OFF GRID (`src/components/Scheme.tsx`), because the company's photos are 640 px wide. The green cable of the logo is the only motif; it returns in the list of services.
- Orders go by phone or e-mail, as in the shop. Links to shop pages use `http://`, linked pictures `https://`.
- Monitored places: the source does not say who installed them, so they are called "monitorizate". On 23 December 2026 the data pages showed no measurements, so the texts promise none and no page links to them. Open such pages in a browser and wait for the values before you link them.
- Two photos carry a camera rotation mark although they are upright. Browsers turn them, and `image-orientation: none` does not work for pictures from another site, so upright copies are in `public/images/`. Check linked photos for EXIF orientation.
- Not used: stock photos, a photo with another company's name and phone, photos with recognisable people.
- The Facebook link was not opened (robots refused there).
- Code started from the `geoconstruct` branch. New blocks: `Services`, `Kits`, `Products`, `Systems`, `Columns`. Products are one file each in `content/products/`.
