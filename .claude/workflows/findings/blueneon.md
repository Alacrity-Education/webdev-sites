# blueneon: Blue Neon SRL, Craiova

Water-treatment chemicals and equipment. Read on 23 December 2026. Language: Romanian only.

## Sources

- www.blueneon.ro: front page with five logos, and the sections `/anios/` and `/amoeba/`.
- www.fineamin.ro: the firm's site for FINEAMIN and Helawax products.
- www.pompadozare.ro: the firm's site for dosing pumps and instruments.
- www.fotonplus.ro belongs to FOTON PLUS SRL. It is only linked: nothing on this site comes from it.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| FINEAMIN (tile) | Group "Tratare apă FINEAMIN" |
| FINEAMIN: six applications on its front page | The six drawings on the front page, `/tratarea-apei` |
| FINEAMIN: Tehnologia (Despre, Avantaje) | `/tratarea-apei#tehnologia`, links in `/documentatie` |
| FINEAMIN: Documentație, Studii de caz, Noutăți, Legislație | Links in `/documentatie` |
| FINEAMIN: Referințe | `/industrii-si-referinte#referinte` |
| FINEAMIN: Certificări, Reprezentant autorizat | Last section of `/documentatie` |
| FINEAMIN: Produse | `/produse-fineamin` |
| FINEAMIN: seven industries | `/industrii-si-referinte`, each with a link to its page |
| FINEAMIN: page for collaborators | `/contact`, link |
| "pompe dozatoare" (tile) | Group "Pompe dozatoare" |
| Pompe de dozare: solenoid (eight ranges), stepper, motor | `/pompe-dozatoare`, every model linked to its page |
| Sisteme complete, Instrumente, Debitmetre, Sonde, Accesorii | `/echipamente` |
| ANIOS (tile) | `/dezinfectanti-anios` |
| AMOEBA (tile) | `/biocid-amoeba` |
| FOTON PLUS (tile) | "Energie FOTON PLUS", external link |
| Contact (every section) | `/contact` |

## Decisions

- The menu follows the order of the five logos on the front page: FINEAMIN, ANIOS, AMOEBA, FOTON PLUS, dosing pumps.
- Colours: the blue and greys of the firm's molecule logo, redrawn as flat vectors in `src/components/Logo.tsx`.
- Motif: atom and bond. One pipe with round nodes joins the six drawings (`src/components/StationArt.tsx`) and closes the first screen of the inner pages.
- Product photos are linked from pompadozare.ro at 400 px. The photo of the drums is a lighter, converted copy.
- Pump ranges are shown under their own names; the makers are listed in a separate section.
- Flow and pressure by series carry the year of their page (2014) in the heading.
- ISO certificates: only the year they were issued, with a request to ask for the current ones.
- No names of staff; company phone and e-mail only.

## Placeholders

- Opening hours (`/contact`).
- ANIOS products now available (`/dezinfectanti-anios`).

## Questions for the firm

- Which address should visitors use, and is there one for deliveries?
- What are the opening hours?
- Which certificates are in force?
- Which ANIOS and Amoéba products are supplied now?
- Which references may be shown, and are there newer ones?
- Which delivery conditions apply now to pumps and equipment?
- Are there photos of the firm's own work, team or premises?
- Is there compliance documentation for food plants and hospitals that visitors may download?

## For the next site

- Six small drawings that each stand on their own reflow better than one wide picture with clickable points: a row on desktop, a list along a vertical pipe on phones.
- A firm can spread its business over several domains. Read the `robots.txt` and the terms of each one: they can differ, and one can belong to another company.
