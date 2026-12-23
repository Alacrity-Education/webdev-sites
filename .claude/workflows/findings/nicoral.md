# nicoral

Redesign proposal for NICORAL SRL: PVC and aluminium joinery, profiles and accessories, Târgoviște and Pitești.
Source: https://www.nicoral.ro/termopane-targoviste/, read on 23 December 2026. Romanian only.

## Original menu and where each item went

The original menu is flat, so this one is too, in the same order.

| Original | Here |
| --- | --- |
| Prima pagina | `/` |
| Activitatea noastra | `/activitatea-noastra`; 22 of the 44 photos, sorted, and a link to the full gallery |
| Contact | `/contact` |
| Despre noi | `/despre-noi`; also holds the "Parteneri" logos of the side column |
| Produse | `/produse`, with the same two groups: production and shop |
| Utilaje si accesorii | `/utilaje-si-accesorii`; the English machine types are translated |
| GDPR (footer) | footer link to the official page |

## To be supplied by the firm

- opening hours of both branches
- whether it measures, delivers and fits, where and how fast; duration of the guarantee
- place and year of the works in the photos
- whether the payment in 10 instalments and the dealer prices on the home page are still offered: the pages ask visitors to phone
- street number of the shop in Piața Aurora
- which product "AALII" and "profil românesc" name

## Choices

- The street is written "Dinu Lipatti"; the source has "Dinu Lipati".
- "Despre noi" names Vorne and Roto as hardware for the firm's own joinery, "Produse" names Vorne and G-U as goods in the shop. Each stands in its own place here.
- Radal, Naturel and Bautech appear only in the history; today's profiles are Teraplast and Delta.
- Left out: the line about allergies, and the share of blocks of flats in the town.
- Photos not used: people in close-up, readable number plates, shelves with old prices, buildings and kiosks with another firm's name.
- All photos are linked. None is wider than 800 px, so the first screen shows one at half the width.
- The logo is published only at about 140 px; it is redrawn by hand as SVG strokes (`public/nicoral.svg`).

## For the next site

- A small geometric wordmark is easier to redraw as strokes (a wide white one under a narrow coloured one) than to trace.
- The motif comes from the logo: its three roof strokes continue the cut corner of the first photo (`Roof` in `src/components/Hero.tsx`).
- Fonts such as Outfit join "tt", "fi" and "fl"; `font-variant-ligatures: no-common-ligatures` keeps names and e-mail addresses readable.
