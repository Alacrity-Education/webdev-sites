# orionlogistics

Orion Logistics SRL, freight forwarder in Constanța. Source: https://orionlogistics.ro/ (Romanian, with a full English version),
read on 23 December 2026. Here Romanian is at `/` and English at `/en`; the switch leads to the same page.

## Original menu and where it went

Five items, same order and labels. The two hub pages open as dropdowns.

| Original (RO / EN) | Here |
| --- | --- |
| Acasă / Home page | `/`, `/en` |
| Despre Orion Logistics / About Orion Logistics | `/despre-orion-logistics`, `/en/about-orion-logistics` |
| Servicii / Services, with six pages | dropdown: `/servicii` and `transport-maritim`, `-fluvial`, `-rutier`, `-aerian`, `-feroviar`, `servicii-anexe-transportului`; the same in English |
| Dicționar / Dictionary, with two pages | dropdown: `/dictionar`, `/dictionar/clasele-imo`, `/dictionar/incoterms-2010`; the same in English |
| Contact | `/contact`, `/en/contact` |
| RO / EN flags | "English" / "Română" in the header |

## Placeholder to fill

- Office hours (contact page).

## Questions for the company

- Which opening hours apply?
- Does the free zone licence cover Constanța only? The pages name Constanța.
- On which floor is the registered office? The pages say "et. I".
- Are the memberships (USER, CCINA), the licences (CNAPM, ARR) and the 50,000 euro insurance current? Visitors are asked to request the valid documents.
- Which road destinations are served today? Visitors are asked to phone before preparing the cargo.
- Which wording applies to IMO divisions 4.1 and 4.2? Both languages here describe 4.1 as flammable solids and 4.2 as spontaneous combustion.
- Should the dictionary move to Incoterms 2020?
- Is there a description of the chartering and ship agency services? They are named on the home, Services and About pages.
- Is there a larger logo file, and are there photos of the company's own operations?

## Choices

- Photos are linked and shown no larger than their file (988 × 300 and 265 × 124). Their light frame is cut off with CSS. No caption says that they show the company's vehicles.
- The logo was redrawn as SVG from the published picture: letters by hand, small lettering from Carlito. Its O gives the ring used for list markers, the IMO numbers and the ports on the map.
- The "Ce aveți de transportat?" table on the home page only repeats what each service page says it carries (`content/services.ts`).
- The "Cine plătește" table sums up the definitions below it. Insurance is filled in only where the term asks for it.
- In the English Incoterms page, FOB, CFR and CIF say "on board the vessel", like the Romanian page.
- The e-mail button opens a message with five lines to fill in (goods, weight, from, to, when). These are a suggestion, not a form of the company.
- River map: Natural Earth data (public domain); the Main–Danube canal and the canal to the sea were added by hand. Street map: OpenStreetMap, building St6, Strada Primăverii 6.

## For the next site

- A long waterway or road can be drawn from Natural Earth: join the river segments into a graph, bridge small gaps at a higher cost, and take the shortest path.
- When the largest photo is under 1000 px, put a panel with the phone beside it instead of stretching it.
- Check the title of the page on your port before testing: another site may already be served there.
