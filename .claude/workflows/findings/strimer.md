# strimer

Source: https://www.strimer.ro/ (robots.txt allows everything except `/cgi-bin/`; no terms page). Read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Panouri solare | `/panouri-solare` |
| Panouri fotovoltaice | `/panouri-fotovoltaice` |
| Construcții | `/constructii` |
| Contact | `/contact` (the highlighted button) |

The original menu is flat, but its home page leads to more services by tiles. They are grouped here under a sixth item, "Alte servicii", which also repeats in the footer.

| Home tile or other page | Here |
| --- | --- |
| Sisteme solare | the engineer's advice is in `/panouri-fotovoltaice#oferta` and `#sfaturi`; the rest is an article of another website and is not copied |
| Panouri cu tuburi vidate, promotion page | `/panouri-solare#tuburi-vidate` |
| Aspirație centralizată | `/aspiratie-centralizata` |
| Ecoîncălzire în infraroșu | `/ecoincalzire-infrarosu` |
| Topirea gheții | `/topirea-ghetii` |
| Fântâni aeratoare, roboți de tuns iarba, răcire prin ceață, mașini de săpat șanțuri, mobilă din PAL | sections of `/alte-servicii` |
| Verificări prize de pământ | `/instalatii-electrice` |
| Închiriere / vânzare nacelă | `/alte-servicii#nacela` |

Cookie and privacy pages describe the original website and are not carried over. The page of partner links (web directories and blogs, reached from the page footer) does not help a customer and is not carried over either.

## Open placeholders

- Opening hours (`/contact`).
- ANRE certificate: number, type, validity (`/instalatii-electrice`).

## Choices to confirm with the company

- The prices of the vacuum tube panels (1800 and 2700 lei) have no date in the source, so they are shown with a request to confirm by phone. The picture files on that page date from February 2019 or earlier.
- Savings of infrared heating: the source gives 30–70% in one place and 40–60% with a thermostat in another. Only the second is shown.
- Common data of PANDA SLIM that did not say which size they describe were left out (fluid 2 l, 10,7 kg, 2322 × 1074 mm, tubes 9 mm). The size table is complete.
- "Unic importator" for the ONOSI panels has no date and is not repeated; the page says that the company imports them. The manufacturer's website refuses robots, so it is not linked.
- The directions (strada Ion Irimescu, DJ 209C) come from the map picture on the company's contact page, dated 2013. The map link opens the street, not the building.
- Building site photos: May 2014 by their camera data; the address comes from the site sign in the same gallery.

## Pictures

- All linked, except the picture of the premises: cropped, with a number plate covered.
- Pictures that do not show the company's own work are marked "Imagine de prezentare".
- The photo of the mower robot shows another brand and is not used.

## For the next site

- Slim base from `amperproiect`; new blocks here: `Cells` (services as cells of a solar panel), `Model` (key data, the rest in `<details>`), `Table` (rows become lists on phones), `Steps`, `Offers`.
- ImageMagick: a mask with `-composite` blurred the whole picture. Cover a number plate by shrinking and enlarging a crop, then look at the result.
- Camera data (`identify -format '%[EXIF:DateTimeOriginal]'`) often dates undated photos.
- Bold titles need a line height of at least 1.16: below that the comma of ț touches the circumflex of î on the next line.
- A 404 page made of the first screen alone needs its own space above the footer.
- Drawings and product pictures under 400 px look best at their own size beside the title.
