# strimer

Source: https://www.strimer.ro/. Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Panouri solare | `/panouri-solare` |
| Panouri fotovoltaice | `/panouri-fotovoltaice` |
| Construcții | `/constructii` |
| Contact | `/contact` (the highlighted button) |

The menu is flat. The services reached by tiles on the home page are grouped under a sixth item, "Alte servicii", which also repeats in the footer.

| Home tile or other page | Here |
| --- | --- |
| Sisteme solare | the engineer's advice is in `/panouri-fotovoltaice#oferta` and `#sfaturi` |
| Panouri cu tuburi vidate | `/panouri-solare#tuburi-vidate` |
| Aspirație centralizată | `/aspiratie-centralizata` |
| Ecoîncălzire în infraroșu | `/ecoincalzire-infrarosu` |
| Topirea gheții | `/topirea-ghetii` |
| Fântâni aeratoare, roboți de tuns iarba, răcire prin ceață, mașini de săpat șanțuri, mobilă din PAL | sections of `/alte-servicii` |
| Verificări prize de pământ | `/instalatii-electrice` |
| Închiriere / vânzare nacelă | `/alte-servicii#nacela` |

Cookie and privacy pages and the page of partner links are not carried over.

## Questions for the company

- Opening hours (`/contact`)?
- ANRE certificate: number, type, validity (`/instalatii-electrice`)?
- Price and stock of the vacuum tube panels?
- Which brands of photovoltaic modules are available now?

## Choices

- No prices: visitors are asked to phone for price and stock.
- Savings of infrared heating: 40–60% with a thermostat.
- PANDA SLIM: the size table is complete; only data given per size are shown.
- The page says that the company imports the ONOSI panels.
- Directions: strada Ion Irimescu, DJ 209C. The map link opens the street.

## Pictures

- All linked, except the picture of the premises: cropped, with a number plate covered.
- Pictures that do not show the company's own work are marked "Imagine de prezentare".
- The photo of the mower robot shows another brand and is not used.

## For the next site

- Slim base from `amperproiect`; new blocks here: `Cells` (services as cells of a solar panel), `Model` (key data, the rest in `<details>`), `Table` (rows become lists on phones), `Steps`, `Offers`.
- ImageMagick: a mask with `-composite` blurred the whole picture. Cover a number plate by shrinking and enlarging a crop, then look at the result.
- Bold titles need a line height of at least 1.16: below that the comma of ț touches the circumflex of î on the next line.
- A 404 page made of the first screen alone needs its own space above the footer.
- Drawings and product pictures under 400 px look best at their own size beside the title.
