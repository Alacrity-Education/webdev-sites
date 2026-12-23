# edilcom (edilcom.ro)

Romanian, 13 pages. Source: the firm's own website, edilcom.ro, read on 23 December 2026. Its robots.txt closes
`/img/`, `/css/`, `/js/`, `/upl/`, `/captcha/` and `/useful.php`, among others; scripts did not request these.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi: Istoric | `/despre-noi`, in the dropdown "Despre noi" |
| Despre noi: Misiunea noastra, Referinte | placeholder on `/despre-noi` |
| Despre noi: Galerii de imagini | `/galerie`; the bag drawings are on `/eurocontainere` |
| Servicii (four) | `/servicii`, one section each, all in the dropdown |
| Produse, Fibre de Armare | `/fibre-de-armare`, `/edifiber-3-fibri`, `/edifiber-3-multi` |
| Produse, Eurocontainere (lifting 1-2 puncte, 4 puncte) | `/eurocontainere`, one table and two sections |
| Produse, Geotextile (four products) | `/geotextile`, one section each |
| Portofoliu | `/portofoliu`, years in the title |
| Stiri | `/stiri`: the firm's own article of 16 October 2008; three press articles of 2009 as links |
| Contact | `/contact` |
| Solicita oferta (form) | band `#oferta` on every page: phones, a prepared e-mail, a link to the firm's form |
| English | not made; Romanian only |

## Open placeholders

- Opening hours.
- Mission and client references.
- Technical sheets of the geotextiles.

## Questions for the firm

- Which opening hours apply?
- What are the elasticity modulus of FIBRI and MULTI and its unit, and the density of MULTI?
- How many people work at the firm today, and which countries does it export to?
- Which europubele and waste containers are supplied, and in which models?
- Which technical data apply to each geotextile?
- Which data sheets and certificates are current?
- What are the bag types in the drawings called?
- Were EDIFIBER fibres used on the tram line in Bucharest?
- Which works since 2012 should appear?
- Which photos show the firm's own premises and works?

## Decisions

- Photos: all linked; a selection is used. Captions say only what a photo shows, never a place or an owner.
- The geotextile close-ups are shown at 150 px, and at 88 px on phones. The big bag page opens with one of the firm's drawings.
- Documentation buttons lead to the firm's product page, because robots.txt closes `/useful.php`.
- The logo is an SVG: plate drawn by hand, lettering and strands traced.
- Colours: the logo's teal, darker for text and buttons, black for the first screen, light grey for quiet areas.

## For the next site

- A number field must read "1.200" as twelve hundred: Romanians write thousands with a dot.
- `Table.tsx` with its CSS: a comparison table whose rows become small blocks on phones, using `data-label`.
- `Dose.tsx`: a small calculator from one published figure, with the tolerance shown.
- In `SiteMenu` with three groups of links, set three columns and let the first link span them all.
- Check the real sharpness of a photo at 100%, not only its size in pixels.
- With photos blocked, a grid without `grid-template-columns: minmax(0, 1fr)` in its one-column state is widened by the alt text. Set it for every grid at once.
