# energodrobeta

Source: https://energo-drobeta.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi: Activitate | `/activitate`, in the same dropdown |
| Despre noi: Istoric | `/istoric`, in the same dropdown |
| Cariere | `/cariere`; applications go to the published e-mail address |
| Contact | `/contact`; phone and e-mail in place of the form |
| Footer, Servicii (5 names) | `/servicii`, one row each, with the same footer group |
| Footer, Lucrări reprezentative (5 names) | `/lucrari-reprezentative`, one card each, with the same footer group |
| Footer, Certificări (6 scans) | `/certificari`, also in the "Despre noi" dropdown |

"Servicii" and "Lucrări reprezentative" are plain menu links: each leads to one page that shows all five names at once.

## Placeholders and questions for the company

- What does each of the five services include, and in which area do you work (`/servicii`)?
- Year, client, work done and photos for each of the five works (`/lucrari-reprezentative`)?
- Which certificates and personal attestations are in force today (`/certificari`)?
- Which positions are open (`/cariere`)?
- What are the opening hours, and who answers requests for offers (`/contact`)?
- Where exactly is the entrance on Strada Padeș? The map link shows the street.
- Is there a vector file of the logo?

## Choices to confirm with the company

- First screen and works: our own drawings, one for each kind of work named, marked as symbolic. They are not images of the works.
- Logo triangle redrawn as SVG from the published logo; the name is set beside it.
- Romanian spelling with diacritics: Halânga, Șimian, Padeș.
- Certificates are shown with their period, 10.10.2013 to 10.10.2016.

## For the next site

- Without photos of a builder's works, the names of the works are enough for a first screen: one drawing for each kind,
  all 300 units high, in a flex row with `flex: <width> 1 0`. They keep one scale and one ground line at any width.
  On a phone the same list becomes rows with the drawing on the left.
- Take the shading of the drawings from the logo (here: white face, black side), so they need no other colours.
- A logo with a black part needs a white plate on a black footer.
- Six menu items and the phone button need 1130 px here, so the bar starts at 1180 px. `menu-test.mjs` does not measure
  the page at the breakpoint itself: check `scrollWidth` there with a short script.
