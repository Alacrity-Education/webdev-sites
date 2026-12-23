# transexpresprompt

Source: https://transexpresprompt.ro/ (Romanian only), read on 23 December 2026.

## Original menu and where each item went

The menu is flat: five items, no groups. The labels and their order are kept.

| Original | Here |
| --- | --- |
| Home | `/` ("Acasă") |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii`, with the fleet under `#parc-auto` |
| Cariere | `/cariere` |
| Contact | `/contact` |
| Valorile in care credem (linked from the home page and the side column) | `/despre-noi#valori`, one anchor for each value |
| Termeni si conditii, Politica de confidentialitate (footer) | footer link to the official page |

The phone number, which stands in the official header, is the only highlighted button.

## Choices

- Address: Șos. Olteniței 181, from the text and the footers.
- Vans and curtain-siders: the pages ask visitors to ask by phone about the load limit.
- The volume shown is 20–25 m³, with a request to confirm it.
- Sector 3 of the registered office comes from the privacy notice.

## Look

- No photos are linked. The first screen is the road of the logo, redrawn large
  (`src/components/Drawings.tsx`); it runs into the dark band where three drawings show the vehicle types.
- `public/brand/logo.svg` is the official 234 px logo, lettering traced with `potrace`, road redrawn by hand. Good up to about 80 px high.

## For the next site

- An SVG with `preserveAspectRatio="… slice"` and a width in percent crops its side between phone and desktop, and slid under the title.
  Give it the height and an `aspect-ratio` instead, and look at 768 and 1024 px.
- Dashed lines in neighbouring columns meet cleanly with `background-repeat: round`.

## Questions for the company

- What are the inner dimensions of the vans? The page shows the volume of 20–25 m³ only.
- Which work location should the site show: Șos. Olteniței nr. 181 (used here) or Bd. Theodor Pallady nr. 44 D?
- What is the limit for vans and curtain-siders: 3.5 tonnes or 1,500 kg? What is the inner volume?
- What are the rates, the number of vehicles, and can the company send photos of the fleet?
- What are the name of the insurer and the limit of compensation?
- Which jobs are open, what are the opening hours of the office and dispatch, and what is the tax number?
