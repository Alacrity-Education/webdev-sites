# avglobal

Prototype for SC A&V GLOBAL COM SRL (A&V Global), București: PVC and aluminium windows and doors, blinds and
accessories. Source: http://avglobal.ro/, read on 23 December 2026. One language, Romanian.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`: the short presentation is "Despre firmă" |
| Produse > Tâmplărie PVC | `/tamplarie-pvc` |
| Produse > Tâmplărie aluminiu | `/tamplarie-aluminiu` |
| Produse > Plase insecte, Jaluzele verticale, Jaluzele orizontale, Glafuri și pervaze, Rulouri exterioare, Uși de garaj | one section each on `/alte-produse` |
| Produse > Amenajări interioare | not shown, see the questions |
| Realizări | `/realizari`: photos and the list of clients |
| Contact | `/contact`, with what to say when asking for an offer |

## Open placeholders

- Opening hours (`/contact`).
- Models, operation, colours and sizes of roller shutters and garage doors (`/alte-produse`).

## Questions for the firm

- Are the three phone numbers and the e-mail address the ones customers should use? The fax number is written here with the Bucharest code, 021.
- Should orders and messages arrive by phone and e-mail only?
- What are the opening hours? Can visitors come to Str. Fabrica de Chibrituri 24-26 without calling first?
- Which profile, hardware and glass systems are offered now, with which values?
- Which roller shutters and garage doors are offered?
- Is interior fitting-out (amenajări interioare) offered?
- Which recent works can be shown, with place and year?
- In which area does the firm fit windows, and with what guarantee and delivery time?

## Choices

- Technical values come from the product pages. The colour count, the number of chambers, the profiles of 1.2 and 1.1 W/m²K, the anti-burglary plate and the low-emission and sound values of the glass come from the leaflet on the home page. Each page asks visitors to confirm them by phone.
- Hardware life-cycle figures from the leaflet are left out: they are the maker's.
- Plans for past years are left out.
- Photos are converted copies, cropped where a car or a person stood at the edge. The dark close-ups of a curtain wall and catalogue pictures are left out.
- The sign is redrawn as `public/logo.svg` (letters by hand, "GLOBAL" from the outlines of Liberation Serif).
- Amber comes from the stained glass in the firm's own door photo.

## For the next site

- Small firms with small photos: a drawing can carry the first screen. Here a house has one bay per product, and each bay is a link (`src/components/House.tsx`, `Bay.tsx`). It is a CSS grid, so eight bays are two storeys of four on wide screens and four storeys of two on phones. The same bays illustrate the product rows.
- The four ways a window opens (`src/blocks/Openings.tsx`) and the largest sizes to scale (`src/blocks/MaxSizes.tsx`) are drawn from published text.
- Read `robots.txt` of map and geocoding services too, before the first request: Nominatim closes `/search` to robots.
