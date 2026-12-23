# veerall

Prototype for VEER ALL SRL (VeerAll), Timișoara: distributor of PVC profiles, sills, insect screens, hardware and machines to window makers.
Source: http://veerall.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Distributie | `/distributie`; menu group with one page per product group |
| Distributie, Duma-Board | `/distributie/glafuri`, with Duma-Frame |
| Distributie, Schonline | `/distributie/profile-pvc` |
| Distributie, Erik & Krauss | `/distributie/utilaje` |
| Distributie, Sinax | `/distributie/plase-de-tantari` |
| Feronerie, Delta Aluminium, Roto, VBH (named on the front page and in Despre noi) | `/distributie#feronerie` |
| Comenzi | `/comenzi`: phone, e-mail, fax, and what to write for each group (hardware included), with an e-mail already started |
| Cariera | `/contact#cariera`, in the menu and in the footer |
| Contact | `/contact` |
| Despre noi (linked from the front page) | `/#despre-noi` |

## Questions for the firm

- Which brands and models are on offer now, and for which of them is VeerAll the importer?
- Which hardware does it sell, and which products from Delta Aluminium, Roto and VBH?
- What does each Erik & Krauss machine do? Is the last model called A-550 or AT-550?
- Do the published figures of each machine, A-410 included, still apply?
- In which unit are the sizes of the Sinax accessories (17x25, 10x20, 17x42)?
- Does the photo of the 60 mm profile show ECOLINE60 or LINE60?
- Opening hours, prices, minimum order, payment, delivery area and terms, open positions?
- Can it send the logo as a drawing file, and photos of the store and of the products at full size?

## Choices

- Every picture here is a changed copy: cropped to the product, small icons painted over beside the profiles, colour samples cut from the colour chart.
- Pictures are shown at their published size and not enlarged. The first screen is our own drawing of a window cut through (`WindowSection.tsx`): the title stands on the sill, and each label leads to that product's page.
- The name is set in Andada Pro, close to the lettering of the wordmark. Colours are those of the wordmark: orange `#ff3300` and dark brown.
- Sill depths are drawn to scale (`SillDrawing.tsx`). The choice of depth and colour writes both codes into an e-mail; nothing is sent from the page.
- "Importer" is stated without "sole". The number of years on the market is left out.
- Map: OpenStreetMap, building with number 22 (way 110971386), the place marked on the firm's own map.

## For the next site

- White on `#ff3300` reaches only 3.7:1. Very dark brown on it reaches 4.6:1, so it works for normal text and buttons.
- When only pictures of about 300 px exist, a wide drawing of the product in use makes a better first screen than an enlarged picture.
- Labels placed over a drawing in per cent stay on their part at every width if their leader lines start under the label.
- `overflow: visible` with `clip-path: inset(0 -100vw)` lets one part of a cropped SVG run on to the edge of the screen.
- When the Overpass servers do not answer, `api.openstreetmap.org/api/0.6/map?bbox=` gives the same data for a small area.
