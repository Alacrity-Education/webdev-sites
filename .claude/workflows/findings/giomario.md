# giomario

Source: https://giomario.ro/ (Romanian, English and Italian: a start page with three flags, then one page per language with
three slides). No `robots.txt`. Read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Start page: română, english, italiano | Languages in the header and footer of every page: `/`, `/en`, `/it` |
| Logo | The front page of the language |
| Slide "Piese prelucrate prin așchiere cu ajutorul mașinilor cu CNC" | First screen; `/prelucrari#strunjire` and `#frezare-filetare-gaurire` |
| Slide "Componente industriale pentru diferite domenii de activitate" | Purple area on the front page; `/prelucrari#componente-industriale` |
| Slide "Dispunem de mașini clasice pentru execuția pieselor de dimensiuni mai mari" | `/prelucrari#masini-clasice` |

The original has no menu groups, so the menu is flat: Acasă, Prelucrări, Contact, and the button "Cere ofertă".
English: `/en/machining`, `/en/contact`. Italian: `/it/lavorazioni`, `/it/contatti`.

The operations (turning on CNC turning centres; milling, threading and drilling on CNC vertical machining centres) and the
place (Beiuș, Bihor) come from the page descriptions in the source of the company's own pages.

## Open placeholders

- Phone, e-mail, street and number, opening hours (`/contact`, the front page, the footer).
- Machines, largest sizes, materials, tolerances, quantities (`/prelucrari`).
- Where to send a request for a quote, what it contains, format of the drawings (`/contact#oferta`).

## Questions for the company

- Which phone number, e-mail and address should customers use? Is the workshop in Beiuș or in Pocola?
- When is the workshop open?
- Which machines are in use, CNC and classic, and with which largest working sizes?
- Which materials are machined? Plastics too?
- What should a request for a quote contain, and are single parts and series both possible?
- Are there larger original photos, and more photos of finished parts?

## Choices to confirm with the company

- The photo captions only describe what is visible.
- The logo is redrawn as SVG; its line of text is the published one in each language.
- The flange of the logo frames the first photo; no other shapes are used.

## For the next site

- Round pictures inside a published strip can be shown one by one without a copy in git: `src/components/RoundPhoto.tsx`
  places the linked strip with percentages from a centre and a radius in the strip's own pixels.
- Where two circles overlap in the strip, `.chain` in `globals.css` repeats the overlap with a `radial-gradient` mask whose radius
  is given in percent (an `ellipse`, since a `circle` takes no percentages).
- Three languages: `src/components/routes.tsx` holds the pages once; every language has its own root layout.
