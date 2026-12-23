# weglandalpin

Redesign prototype for WEGLAND ALPIN SRL, sawmill and wood impregnation, Lipova, Arad county.
Source: http://www.weglandalpin.ro/ (five languages, read on 23 December 2026).

## Original menu and where each item went

| Original (Romanian menu; the other four are the same) | Here |
| --- | --- |
| Despre noi, also the first page | `/` and `/despre-noi` ("Despre firmă" in the menu) |
| Produse: Traverse lemn | `/traverse-lemn` |
| Produse: Traverse de grădină | `/traverse-de-gradina` |
| Produse: Panouri asamblate | `/panouri-asamblate` |
| Produse: Lemn de foc | `/lemn-de-foc` |
| Produse: Cherestea | `/cherestea` |
| Produse: Bușteni | `/busteni` |
| Imagini | `/imagini`, one gallery grouped by product, with the photos of the galleries in all languages |
| Film | Left out until there is a film to show (see the questions) |
| Despre noi: Tehnologie | `/tehnologie` |
| Despre noi: Strategii de prețuri | `/despre-noi#preturi` |
| Despre noi: Piața de desfacere | `/despre-noi#piata` |
| Despre noi: Certificări și diplome | `/certificari-si-diplome` |
| Contact | `/contact` |
| Languages: română, magyar, italiano, українська, english | `/`, `/hu`, `/it`, `/uk`, `/en`, 12 pages each; the switch opens the same page in the other language |

## Questions for the company

- Which certificates and railway approvals are in force now (ISO, FSC, railway supplier licence, homologation, forestry attestation)?
- Are the mat prices current, and do they include VAT?
- Which garden sleeper sizes are usual or in stock, and at what price?
- With which oil are garden sleepers treated?
- Opening hours of the yard? Delivery area and cost? Minimum order?
- Firewood: is it sold to households, and at what price per tonne?
- Is there also a yard in Păuliș that customers can visit?
- Is there a presentation film to show?
- Can we get larger photos? The published ones are up to 550 px wide.

## Placeholders on the pages

- Garden sleepers: usual sizes and prices. Contact: opening hours.

## Decisions

- "Panouri asamblate" are mats for excavators and cranes, not fence panels.
- Mat prices stand under the heading "Prețuri orientative pe panou: sunați înainte".
- Certificates and railway documents are captioned with their validity date; visitors are asked to request the current ones. The 2009 sleeper sizes carry their year in the heading.
- Species names follow the Romanian page in every language.
- Photos are linked over https from the `www` host; none is copied. `public/og.jpg` is a composition of three of them.
- The logo is traced from the published picture with `potrace` (16 times enlarged, one shape for all ink, the yellow on top).

## Notes for the next site

- Five languages with one root layout: `src/app/[[...slug]]/layout.tsx` reads the language from the first part of the address, so `<html lang>` is right without a layout per language. The 404 page is `src/app/global-not-found.tsx`.
- A page has a `key` that is the same in all languages; the switch and the `hreflang` links are built from it.
- Photo captions: each file in `content/media` names a `subject`, translated once in `content/globals/<lang>.json`.
- Commissioner has ș, ț, ő, ű and Ukrainian Cyrillic in one family.
- `crawl.mjs` does not know the notice in Ukrainian ("Неофіційний сайт"): it reports "no unofficial notice" for the 12 `/uk` pages.
- `npx tsc --noEmit` gives no errors on this branch.
