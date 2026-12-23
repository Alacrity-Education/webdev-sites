# arcomgealan

Redesign proposal for ARCOM GEALAN SA, Bucharest: PVC windows and doors from GEALAN profiles, made and fitted.
Source: https://arcom-gealan.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

The original has a top bar without groups and, on every page, a side list with the products in four groups.

| Original | Here |
| --- | --- |
| Despre noi (front page) | group "Despre noi": `/despre-noi` |
| Fabrica | group "Despre noi": `/fabrica` |
| Certificari | group "Despre noi": `/certificari` |
| SHOWROOM | `/showroom` |
| Portofoliu, with six photo pages | `/portofoliu`: the list, then the six sets as sections |
| CERERE DE OFERTA | `/cerere-de-oferta`, the red button; the form is linked, not copied |
| Informatii utile | `/informatii-utile`, the same questions in five groups |
| Contact | `/contact` |
| Side list, S 8000 IQ: 5, 6, 7 camere | `/produse/s-8000-iq` with a section each |
| Side list, S 8000 IQ plus | `/produse/s-8000-iq-plus` |
| Side list, S 3000: etansare, design, INLINE | `/produse/s-3000` with a section each |
| Side list, Alte produse: Accesorii, Glafuri, Usi de intrare | `/produse/accesorii` (nets, shutters and roller shutters are sections), `/produse/glafuri`, `/produse/usi-de-intrare` |
| Side list, GEALAN in culori | `/produse/culori` |

New: `/produse`, an overview of the side list.

## To be supplied by the firm

- certificates in force: the published ones run to 2008, 2011 and 2014, and some belong to the profile maker
- opening hours: known only from an undated photo of a sign, shown with a request to phone first; none for the factory
- prices, length of the guarantee, lead times, measuring, payment, delivery area
- registration number and tax number
- names and years of the buildings in five of the six photo sets
- whether the square metres of the reference works mean joinery or floor area
- which e-mail address customers should use for the showroom
- which profile systems are made today
- sizes, colours and photos of window sills

## Choices

- Fitting is stated because the firm's own certificate 4818 C names manufacture and fitting, and the last answer on its information page speaks of professional fitting.
- "Partener autorizat GEALAN" comes from the header picture of the original pages.
- "Universitatea Politehnica" is the only named photo set: the folder of those photos carries that name.
- Captions in the factory describe what is visible; the original has none.
- S 3000 is called "S 3000 IQ" in the page titles and "S 3000" in the menu and text. The menu's name is used.
- The door page speaks of six wood imitations, the information page names seven. Both are mentioned on `/produse/culori`.
- The colour values come from the firm's own colour chart and are marked as approximate.
- No photo is wider than 600 px, so nothing is shown full width. The first screen uses an upright photo of an arched window on a "sill" with both addresses.
- All photos are linked. The "G" of the logo is redrawn as SVG in `src/components/Logo.tsx`; the small words inside it are left out and the name stands beside it.

## For the next site

- An interactive colour page can be rebuilt as radio buttons over an SVG window (`src/components/ColourPicker.tsx`).
- Small product pictures with a white rim: `clip-path: inset(3.5%)` cuts the rim, `mix-blend-mode: multiply` lets them sit on a tinted ground.
- `src/blocks/WindowTypes.tsx` draws window types from a short code ("rfl") with the letters of the firm's order form.
- A bar with six items, a phone number and a button fits in 76rem only with `padding-inline: .45rem` on the items; the number is hidden between 1280 and 1380 px.
