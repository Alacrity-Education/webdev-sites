# transexpresprompt

Source: https://transexpresprompt.ro/ (Romanian only), read on 23 December 2026. There is no `robots.txt` (404).
The page called "Termeni si conditii" is a privacy notice; it says nothing about reuse.
The footer reads "© Toate drepturile rezervate 2015-2018", without further conditions; that is the only date on the pages.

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

## Open placeholders

Which of the two work addresses is current (see below); rates, number of vehicles, photos of the fleet; name of the insurer and limit of compensation; open jobs;
opening hours of the office and of the dispatch; tax number.

## Choices between official statements

- Address: the title of the contact page names Bd. Theodor Pallady 44 D and its map picture marks the same boulevard;
  the text and every footer name Șos. Olteniței 181.
  The second is used.
- Vans and curtain-siders: "up to 3.5 tonnes" and "goods up to 1,500 kg" stand side by side. The home page gives the lower figure,
  the services page both, with a request to ask by phone.
- The published dimensions give more than the published 20–25 m³. The page shows 20–25 m³ and asks for confirmation.
- Sector 3 of the registered office comes from the privacy notice.
- A third e-mail address, on a general mail service, is left out until the company confirms it.

## Look

- There are no photos of the company's own vehicles, so nothing is linked. The first screen is the road of the logo, redrawn large
  (`src/components/Drawings.tsx`); it runs into the dark band where three drawings show the vehicle types.
- `public/brand/logo.svg` is the official 234 px logo, lettering traced with `potrace`, road redrawn by hand. Good up to about 80 px high.

## For the next site

- An SVG with `preserveAspectRatio="… slice"` and a width in percent crops its side between phone and desktop, and slid under the title.
  Give it the height and an `aspect-ratio` instead, and look at 768 and 1024 px.
- Dashed lines in neighbouring columns meet cleanly with `background-repeat: round`.

## Questions for the company

- What are the inner dimensions of the vans? The page shows the volume of 20–25 m³ only.
- Which work location is right: Șos. Olteniței nr. 181 (used here) or Bd. Theodor Pallady nr. 44 D?
- What is the limit for vans and curtain-siders: 3.5 tonnes or 1,500 kg? What is the inner volume?
