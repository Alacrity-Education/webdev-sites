# radiomed

Source: http://radiomed.ro/ (read on 23 December 2026), its five product brochures and its service offer (PDF, July 2019).
Romanian only. No robots.txt, terms page or copyright notice.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Prima pagină | `/` |
| Produse: Radioterapie: Echipamente cu ortovoltaj | `/produse/ortovoltaj`, with one page each for IoRT-50, T-105, T-160, T-200, T-300 |
| Produse: Radioterapie: Sisteme de poziționare | `/produse/pozitionare`, with `masti`, `perne-suporti`, `placi`, `baie-de-apa` |
| Produse: Radioprotecție (two pages) | `/produse/radioprotectie#ecrane` and `#echipamente` |
| Produse: Cabinete veterinare | `/produse/cabinete-veterinare`, from the veterinary services named on the firm's other pages |
| Produse: Accesorii și mobilier | `/produse/accesorii-mobilier` |
| Produse: Recuperare medicală | `/produse#recuperare`, with a placeholder |
| Produse: Produse | `/produse` |
| Servicii: Consultanță: Servicii | `/servicii`, in the menu as "Laborator „la cheie”" |
| Servicii: Consultanță: Autorizări, Verificări periodice, Asigurarea calității, Legislație | `/servicii/...`, same labels |
| Servicii: Service: Aparate deservite, Servicii oferite, Arie acoperire, Istoric departament service | `/servicii/...`, same labels |
| Despre noi, Contact | `/despre-noi`, `/contact` |

## Choices

- Colours from the logo: orange, yellow, darkened teal. Motif: one blade of the logo's propeller, on the first screen only.
- Pictures are converted copies, taken from the brochures where those are larger. The first picture is the IoRT-50 with its white background removed.
- Units are ordered by maximum voltage; the bar under each uses one 0 to 300 kV scale.
- Values missing for a unit are marked "la cerere". Manufacturer and IoRT-50 mains supply come from the brochures.
- Unit pages and the comparison ask visitors to request current data before planning a room.
- What stands only in the service offer is shown on `/servicii` and `/produse` under its date, July 2019.
- Legislation links lead to the institutions' present pages.
- The list of serviced devices is data (`content/globals/devices.json`, 119 lines) with a search that ignores diacritics, spaces and hyphens. Spelling of a few makers' names was normalised (Storz, Healthcare, Castellini, Messtechnik).
- The county map is drawn from Natural Earth (public domain).
- Partners are listed by name, without links.
- Repair times and minimum room sizes stand beside a request to confirm by phone.

## Open placeholders

- Opening hours.
- Addresses and phone numbers of the regional centres.
- Medical rehabilitation products; veterinary X-ray models.
- IoRT-50: number of applicators and room size, shown as "la cerere"; data for spherical applicators.
- ISO certificate numbers and validity: visitors are asked to request the current ones.

## Questions for the firm

- Which opening hours apply?
- Which regional centres are active, and which counties does each serve?
- Which diagnostic, veterinary and rehabilitation products should be shown, with which models?
- Which ISO certificates are in force (number, issuer, validity)?
- Which norms should the consultancy page name today?
- What are the maximum tube current and focus-skin distances of T-105, and the maximum voltage of T-160?
- Is T-160 mounted on the floor, on the ceiling, or both?
- Which treatment room sizes should be shown for T-200 and T-300?
- Which services of the July 2019 offer are available now?
- Is there a mobile number customers should use?

## For the next site

- Pictures in PDF brochures can be several times larger than those on the pages: `pdfimages -png`.
- A white product photo can be cut out for a coloured background: remove the white connected to the border, then fill back the highlights with a few polygons. Stretch the levels (`magick -level 96%,100%`) to see the real outline.
- A small logo in a PDF often has a separate mask (`smask`): enlarge the mask five times and sharpen it, spread the colours under it, and the logo stays clean at double size.
- Check the title of the page after starting `serve.mjs`: port 4871 was already another site's.
