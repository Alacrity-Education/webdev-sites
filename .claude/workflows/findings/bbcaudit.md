# bbcaudit

Audit and accounting firm in Arad. Official site: https://www.bbcaudit.ro/.
Romanian at `/`, English at `/en`, five pages each. Plain CSS and typed JSON; the structure comes from `site/interaudit`.

## Original menu and where each item went

The original menu is flat and exists in Romanian and English, so this one is flat too, in the same order.

| Original | Romanian | English |
| --- | --- | --- |
| Acasă / Home | `/` | `/en` |
| Despre noi / About us | `/despre-noi` | `/en/about-us` |
| Servicii / Services | `/servicii` | `/en/services` |
| Portofoliu / Portfolio | `/portofoliu` | `/en/portfolio` |
| Raportări periodice / Reports | `/despre-noi#raportari-periodice`, with a link to the official list; in the footer | `/en/about-us#reports` |
| Contact / Contact us | `/contact` | `/en/contact-us` |
| Termeni / Terms | footer link to the official page | same |
| Hartă pagină / Sitemap | the footer lists the pages | same |

## Sources and choices

- Every fact comes from the official page of the same name. The English text is the firm's own, with small edits.
- The portfolio figures carry their period in the heading.
- First screen: our own drawing. The three slanted bars of the logo become papers standing in its disc. The slanted bar also marks the lists.
- One share picture for each language, `public/bbc-audit-share-<lang>.png`, with the drawing and the font of the site.
- The logo is redrawn as shapes from the published one. Charcoal is the main colour, the red of the firm's menu the accent.
- The membership badge is linked from the official site, at its natural size. There are no photos.

## Questions for the firm

- Which opening hours apply? They are marked as missing on the contact page.
- How should the team be presented?
- Which registrations and memberships should the site list?
- Which portfolio figures should the site show?
- Can the firm send photographs of the office or team, and the exact map point?
- Are there periodic reports to publish?

## For the next site

- `src/data/site.ts` stops the build when a page has no translation; `globalNotFound: true` in `next.config.js` is needed for two root layouts.
- A small logo with simple shapes: print the GIF as a grid of characters, read the centre, angle and widths, and write the shapes by hand. Turn the lettering into paths with `fontTools`.
