# moldotech

Source: https://moldotech.ro/ (Romanian only), read on 23 December 2026. No `robots.txt` (404), no terms page, no copyright notice.

## Original menu and where each item went

A flat menu of ten items. The seven services are grouped under "Servicii", in the original order.

| Original | Here |
| --- | --- |
| Home | `/`; the administrator's name is on `/contact` |
| Instalatii electrice | `/servicii#electrice` |
| Automatizari | `/servicii#automatizari` |
| Casa inteligenta | `/casa-inteligenta` (full text) |
| Sisteme de alarma | `/servicii#alarma` |
| Supraveghere video | `/servicii#video` |
| Control acces si pontaj | `/servicii#acces` |
| Detectie incendiu | `/servicii#incendiu` |
| Portofoliu | not shown until there are works (see the questions) |
| Contact | `/contact` |

## Open placeholders

- Descriptions and authorisations for the six services other than Casa inteligentă (`/servicii`).
- Opening hours, tax code, trade register number, area served (`/contact`).
- The company's logo. The valve sign in the header is redrawn from the site's icon; to be confirmed by the company.

## Questions for the firm

- Which works can be shown: name, place, year, photos? They would bring back the menu item "Portofoliu".

## Choices to confirm with the company

- Diacritics added; one missing full stop added; "necesar transmiterii" set to "necesare transmiterii". The examples under "Ce poate face sistemul" are the company's sentences, set as a list.
- "Sisteme de securitate" in the title of the home page sums up alarm, video, access control and fire detection.

## For the next site

- No photos to use: a cable that feeds one drawn device for each service fills the first screen and is also the list of services. It runs across on wide screens and down on phones (`src/components/Circuit.tsx`, `Device.tsx`).
- A list of services known only by name: one row each, with an e-mail link whose subject names the service, and one placeholder for all of them. No empty pages.
- `white-space: nowrap` on every `mailto:` link also catches links with a sentence as label; they left the screen at 320 px while all tests passed.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
