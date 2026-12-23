# ophtatop

Official website: http://www.ophtatop.ro/ (read 23 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/`, through the logo and the footer |
| Servicii: Servicii optica medicala | `/optica-medicala` |
| Servicii: Servicii oftalmologice | `/servicii-oftalmologice`, with the dated price list |
| Afectiuni oftalmologice (Glosar termeni) | `/afectiuni-oftalmologice`, 13 terms, each with its own `#id` |
| Galerie | `/galerie`, a selection without patients |
| Dotari | `/dotari`: the equipment of the 2023 project first, the 2016 list after it |
| Echipa | `/echipa` |
| Proiect (5 posts) | `/proiect`; the equipment post is `/dotari` |
| Contact | `/contact`; the message form opens on the official site |
| Side column: Plusoptix A12C | `/examen-copii`, added to the Servicii group |
| Side column: Visioffice | `/optica-medicala#visioffice` |
| Side column: Icare ic100 | `/dotari#icare` |

## Open questions for the clinic

- Which prices apply now, and does the health insurance house cover any service?
- On which days and hours does each doctor consult? Is the team list current?
- Which e-mail address may visitors use?
- Do the opening hours also apply to the optics shop, and what are the holiday hours?
- Which devices of the 2016 list are still used, Visioffice included?
- From which age can children be examined?

## Choices to check

- The photos are changed copies: resized, some cropped. Photos with patients were left out.
- The logo was traced from the copy inside the project notice (PDF). The same PDF holds the strip of EU logos.
- The project notices are copied word for word from the posts; the PDFs are linked.
- The glossary is the clinic's text with diacritics and small headings, shortened in places.
- Prices are grouped by type; two-price rows (one eye or both, one area or two) are split into separate rows.

## Technical notes

- Built from the small plain-CSS skeleton of armedica, with its own blocks: `split`, `cards`, `facts`, `prices`, `devices`, `gallery`, `glossary`, `notice`, `contact`.
- `src/components/Eye.tsx` draws the eye of the logo around a photo. The photo is an `img` placed over the SVG in per cent, so it keeps `srcset` and `alt`.
- `Md` does not nest: a link inside `**bold**` is printed as text.
- `pdfimages` splits a logo with transparency into a picture and a mask; ImageMagick 7 joins them with `-compose copy-opacity`, picture first, then paste the result on white.
- A share picture can be photographed from the built page with Playwright. Turn JavaScript off in that context, or React puts the original page back.
- `joined` in `src/components/Md.tsx` also keeps "e-mail", "CRK-7000", "9.075 lei", "6 luni" and "nr. 66" on one line at 320 px.
- The phone menu list uses the page's `--gutter`, so its items line up with the logo at 1024 px too.
