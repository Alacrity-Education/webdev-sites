# farlilcom

Redesign prototype for S.C. Farlil Com S.R.L., cleaning company in Craiova, Dolj county. Source: https://farlilcom.ro/ (16 pages, Romanian, read on 23 December 2026).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Servicii | dropdown "Servicii"; its page is "Toate serviciile", `/servicii` |
| Tarife | `/tarife` |
| Portofoliu | `/portofoliu` |
| Contact | `/contact`, with a link to the firm's own form |

The menu is flat, but the services page groups its own pages. That group is the dropdown here, in the same order:

| Page under Servicii | Here |
| --- | --- |
| Spatii rezidentiale, with "intretinere" and "generala" | `/servicii/spatii-rezidentiale` |
| Spatii comerciale, with "intretinere" and "generala" | `/servicii/spatii-comerciale` |
| Spatii industriale | `/servicii#industriale` |
| Curatenia dupa constructor | `/servicii/dupa-constructor` |
| Ambientala | `/servicii#ambientala` |
| Pardoseli din PVC | `/servicii#pvc` |
| Administrarea de imobile | `/servicii#imobile` |
| Servicii speciale (box on every page) | `/servicii#speciale` |

## Open placeholders

- The date from which the prices apply; prices for cleaning after construction work, laundry and steam cleaning.
- Area served; confirmed opening hours, also on holidays; tax code and Trade Register number.
- Photos of the team, equipment and work.
- Laundry delivery: area, time, minimum order.
- Newer clients and work; the letter from Masim Fly România; current certificates with their dates.
- The original logo file: the emblem is our simplified drawing of the published one (a plant in a globe, in cupped hands).

## Notes

- The pages have no dates. Prices are dated around 2010 (footer year), with a request to phone first. The home page has none.
- Prices are in one file, `content/globals/tariffs.json`; pages pick rows by `ids`, so they cannot disagree.
- The recommendation letters are scans. Dates, areas and headcounts are read from them; each area belongs to one client and they are not
  added up. Signatories are not named on the pages. Dated letters are from February 2009, May 2010 and October 2010; the others have no date.
- The certificates have only a number and a standard. OHSAS 18001 has since been withdrawn, so the page asks visitors to request the current ones.
- Left out: the promise of full satisfaction, the comparison with market prices, the guarantee, and the general text of the side column.
- "bi/săptămânal" is kept as the firm writes it.
- The trade note mentions pest control; the firm lists none, so the site has none.
- Photos are linked. They are strips of 680 × 159 px, so frames stay under 400 px wide in most places, cropped to 2:1 with `focus`.
- `public/nufar.svg`: the water lily of the firm's pages, generated as petals projected from 3D.
- Code started from the `corpsolclean` branch. New blocks: `Places`, `Tariffs`, `Letters`, `Jobs`.
- Five short items and a phone button fit in one bar from 1024 px.

## Questions for the company

- Which prices apply now? The ones shown are dated around 2010 and are not on the home page.
- Which certificates are in force?
