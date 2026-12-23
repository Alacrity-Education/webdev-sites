# topotrust

Source: https://topotrust.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

A flat bar of eight items. The service pages have a side list of all eight fields, which is now a dropdown.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Domenii de activitate, with eight pages | `/domenii-de-activitate`, one section per field, same order and titles |
| Producție proprie | not shown yet (see the questions) |
| Clienți | `/clienti` |
| Resurse umane | `/resurse-umane` |
| Certificări | `/despre-noi#certificari`, with the list from the original "Despre noi" |
| Contact | `/contact` |

The newsletter form is not carried over.

## Questions for the firm

- Which own products can be shown, with photos and technical data? They would bring back the menu item "Producție proprie".
- What are the number, issuer and validity of the authorisations and certifications (`/despre-noi`)?
- Which works for clients can be shown: what, when, photos (`/clienti`)?
- What are the opening hours, tax code, trade register number, area served and privacy information (`/contact`)?

## Choices to confirm with the company

- Texts are set in the first person and slightly shortened.
- The service title says "comercial și industrial".
- For the Molex warranty of up to 25 years and the certifications, visitors are asked to request the current conditions and documents.
- The careers page asks applicants to phone first.
- The emblem is redrawn as SVG from the banner.
- Switchgear makers (Legrand, Gewiss, Moeller, ABB) are listed as text; the original shows them as logos.

## For the next site

- The emblem, an open frame with an arrow, became the building plan of the first screen (`src/components/Plan.tsx`). The outer walls are CSS borders, which mitre by themselves when the sides have different colours, and one unit of the drawing is `var(--u)`, computed from the container width, so walls and drawing meet at every width.
- The same drawn signs (`src/components/Sign.tsx`) serve in the plan, the list on the home page and the page with the fields of work.
- `serve.mjs` on a guessed port showed another site of this machine. Ask the system for a free port and check the title before every test.
