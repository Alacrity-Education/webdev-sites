# topotrust

Source: https://topotrust.ro/ (Romanian only), read on 23 December 2026. No `robots.txt` (404), no terms page. The footer has a plain copyright line, without conditions.

## Original menu and where each item went

A flat bar of eight items. The service pages have a side list of all eight fields, which is now a dropdown.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Domenii de activitate, with eight pages | `/domenii-de-activitate`, one section per field, same order and titles |
| Producție proprie | not shown until there are products (see the questions) |
| Clienți | `/clienti` |
| Resurse umane | `/resurse-umane` |
| Certificări | `/despre-noi#certificari`, with the list from the original "Despre noi" |
| Contact | `/contact` |

The newsletter form is not carried over.

## Open placeholders

- Number, issuer and validity of the authorisations and certifications (`/despre-noi`).
- Works for clients: what, when, photos (`/clienti`).
- Opening hours, tax code, trade register number, area served, privacy information (`/contact`).

## Questions for the firm

- Which own products can be shown, with photos and technical data? They would bring back the menu item "Producție proprie".

## Choices to confirm with the company

- Diacritics added. Texts set in the first person and slightly shortened.
- "Uz general și industrial" (home, history) and "uz comercial și industrial" (fields of work) both appear; each is kept in its own place, and the service title says "comercial și industrial".
- The Molex warranty of up to 25 years and the certifications carry no date: visitors are asked to request the current conditions and documents.
- The posts and the client list carry no date: the page asks applicants to phone first.
- The emblem is redrawn as SVG from the banner.
- Switchgear makers (Legrand, Gewiss, Moeller, ABB) are listed as text; the original shows them as logos.

## For the next site

- No usable photo for the first screen: the emblem, an open frame with an arrow, became a building plan (`src/components/Plan.tsx`). The outer walls are CSS borders, which mitre by themselves when the sides have different colours, and one unit of the drawing is `var(--u)`, computed from the container width, so walls and drawing meet at every width.
- The same drawn signs (`src/components/Sign.tsx`) serve in the plan, the list on the home page and the page with the fields of work.
- `serve.mjs` on a guessed port showed another site of this machine. Ask the system for a free port and check the title before every test.
