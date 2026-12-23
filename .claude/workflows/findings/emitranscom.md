# emitranscom

Source: https://emitranscom.ro/ (Romanian and English). Read on 23 December 2026.
Both photos are linked from the company's site, 800 x 600 px.

## Original menu and where each item went

A flat menu of five items in two languages, so this site has no dropdowns. Same order and labels.

| Original | Romanian | English |
| --- | --- | --- |
| Prima pagină / Home | `/` | `/en` |
| Despre noi / About us | `/despre-noi` | `/en/about-us` |
| Construcții / Construction | `/constructii` | `/en/construction` |
| Tavane metalice / Metal Ceilings | `/constructii#tavane-metalice` | `/en/construction#metal-ceilings` |
| Contact / Contact us | `/contact` | `/en/contact-us` |

## Placeholders

- Metal ceilings: types, photos, technical data (`/constructii#tavane-metalice`).
- Certificates in force, with number and validity (`/despre-noi#certificate`).
- Opening hours (`/contact`).

## Questions for the company

- Which metal ceiling products or services do you offer?
- Which certificates are in force today?
- What are the opening hours, and are the address, phone numbers and e-mail address current?
- In which counties do you work?
- Which machines can be rented today?
- Which works may be shown, with place, year and photos?
- Is there a logo?

## Choices to confirm with the company

- The name is set as text over the green band with a cut end, taken from the company's own design. The band is the motif of the site.
- The mobile number is the main one for offers.
- The English text was written again from the Romanian one.
- The map link shows the village, not the street number.

## For the next site

- Two photos of 800 px are enough for a small site if they stay in a column: beside the title, never across the screen.
- `contrast.mjs` does not see a colour drawn by `::before`: the dark text on the green band of the home page is reported at 2.53 and is in fact about 7.
- OpenStreetMap's `robots.txt` closes `/search` and `/node/`; an address with `#map=15/lat/lon` is open.
