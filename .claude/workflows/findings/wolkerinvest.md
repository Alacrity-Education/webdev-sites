# wolkerinvest (Wolker Invest / Wolker Residence, Budești, Vâlcea)

Built on 23 December 2026 for https://wolkerinvest.ro/ (Romanian only). Five pages.

## Original menu and where each item went

The original menu is flat.

| Original item | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi | `/despre-noi` |
| Contact | `/contact`, the highlighted button |
| Proiecte în timpul execuției (footer, home button) | `/proiecte-in-timpul-executiei`, now in the menu |
| Vezi Proiectele Noastre (home button), and the gallery with the price | `/casa`, "Planuri și prețuri" in the menu, with a placeholder for the types offered now |
| Blog (footer) | left out: the five pages cover the houses and the contact details |
| Politică de confidențialitate (footer) | left out: this site has no forms and collects no data |

## Questions for the company

- Which house types are offered now, how many are available, and at what stage are they?
- From which date is the starting price of 130.000 euro, and what does it include?
- What does the usable area of 155 m² include?
- How large is the plot of each house, and which finishes and utilities are included?
- Does the company also offer estate agency services (sale, purchase, rental), and where?
- Which hours apply now for calls and visits?
- Full company name, tax ID, trade register number and registered office?

## Choices

- The price is marked as published by the company, with a request to call for the current one, on the home page too.
- Room areas and heights come from the company's two floor plans, both linked under the tables.
- "CT" on the plan is written "Cameră tehnică (CT)".
- Photo dates are those of the files; where only the month of publication is known, the text says "publicate în".
- Project images are marked as simulated.
- Changed copies in `public/images/`: the front of the house (cut out and straightened) and four project images made smaller. All other photos are linked.
- `public/logo.svg` is traced from the company's logo, without the slogan line, with blue windows so that it works on white.
- Code base: `site/ramsbusinesspark`, with new blocks, colours and first screen.

## For the next site

- Text inside an SVG plan shrinks with it: 32 units in a 990-unit drawing is 11 px on a phone and 10 px in two columns on a tablet. Enlarge it below about 1090 px and drop the unit so that it fits narrow rooms.
- `src/components/Plan.tsx` and `src/site/plan.ts` draw floor plans as SVG from points read off an enlarged plan. Rooms and table rows light up together. Useful for any house or flat with a published plan.
- A photo of a flat front becomes a straight elevation with ImageMagick: cut it out with a polygon mask, then `+distort Perspective` with the four corners of one wall. Check the proportions against a window whose size is on the plan.
- Take the corners from edges that belong to the same line: a corner hidden behind a projecting part gives a leaning result.
- `serve.mjs` on a taken port shows someone else's site. Ask the system for a free port and check the title.
