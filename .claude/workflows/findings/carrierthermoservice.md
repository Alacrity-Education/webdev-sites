# carrierthermoservice (Carrier Thermoservice, Florești, Cluj)

Source: https://carrierthermoservice.ro/, read on 23 December 2026. Romanian only.

## Original menu and where it went

| Original | Here |
| --- | --- |
| Despre noi (front page) | `/` and `/despre-noi` |
| Servicii | `/servicii` |
| Cerere oferta | `/cerere-oferta`, which links to the company's own form |
| Contact | `/contact` |
| International | section `/despre-noi#carrier-transicold`, address still to be supplied |
| Galerie foto (Frigorifice auto, Reparatii semiremorci) | dropdown "Galerie foto", external links to the two albums |
| Produse, second menu: five groups | dropdown "Produse": `/produse/direct-drive`, `/camion`, `/semiremorca`, `/multitemperatura`, `/inregistrator` |
| Service, Service mobil (from the front page) | `/servicii#agregate`, `/servicii#atelier-mobil` |
| Noutati (28 June and 30 July 2013) | dated rows in `/despre-noi` |

## Choices

- `robots.txt` disallows `/files` and `/contact`. The photos are under `/files`, so none was requested, linked or copied.
  The pictures are own drawings; the albums are linked as pages.
- Units are data in `content/catalog/`, one file per group. The tables, the product list and the volume chart read the same files.
- `VolumeChart` compares published maximum load volumes at 30 °C ambient. Units given by cooling power stay out of it.
- Logo: the fan is traced from the published logo, one colour at a time; the name is set as text.
- Skeleton from `site/agrimex`, menu from `parts/`.

## For the next site

- The tools do not read `Disallow` rules. Check by hand that a linked photo's folder is allowed before running them.
- Tracing a small logo with several colours: find the separate shapes in the alpha channel first, then give each its main colour.
  Thresholding by colour leaves a rim of the neighbouring colour around every shape.
- Drawings that share one scale (20 units per metre) can stand in a grid whose columns have the widths of their viewBoxes.

## Open placeholders

- Opening hours; exact entrance on DN 1; tax code and trade register number.
- Warranty terms.
- Current international Carrier Transicold address.

## Questions for the company

- Which models and which technical data are current?
- Are the 24 h assistance through Volvo Action Service, the Schmitz Cargobull authorisation and the ATP extension offered now?
- Which area does the mobile workshop cover, and on which terms?
- How should the relationship with Carrier Transicold be described today?
- May photos of the workshop, repairs and mounted units be used, and can originals be sent?
