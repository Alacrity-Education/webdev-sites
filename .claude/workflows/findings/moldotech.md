# moldotech

Source: https://moldotech.ro/ (Romanian only), read on 23 December 2026.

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
| Portofoliu | not shown yet (see the questions) |
| Contact | `/contact` |

## Questions for the firm

- Which works can be shown: name, place, year, photos? They would bring back the menu item "Portofoliu".
- How should the six services other than Casa inteligentă be described, and which authorisations apply (`/servicii`)?
- What are the opening hours, tax code, trade register number and area served (`/contact`)?
- Is the valve sign in the header, redrawn from the site's icon, the company's logo?

## Choices to confirm with the company

- The examples under "Ce poate face sistemul" are the company's sentences, set as a list.
- "Sisteme de securitate" in the title of the home page sums up alarm, video, access control and fire detection.

## For the next site

- A cable that feeds one drawn device for each service fills the first screen and is also the list of services. It runs across on wide screens and down on phones (`src/components/Circuit.tsx`, `Device.tsx`).
- A list of services without descriptions: one row each, with an e-mail link whose subject names the service, and one placeholder for all of them. No empty pages.
- `white-space: nowrap` on every `mailto:` link also catches links with a sentence as label; they left the screen at 320 px while all tests passed.
