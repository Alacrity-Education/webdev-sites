# ocularius

Official website: https://ocularius.ro/ (read 23 December 2026, Romanian only, no terms page and no copyright notice).
An eye clinic with an optician's shop and a paediatric practice at one address in Craiova. Contact by phone and e-mail.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home (top bar and left column) | `/`, reached from the name in the header |
| Contact (top bar and left column) | `/contact` |
| Despre noi | `/despre-noi`: history and doctors, from the original home page |
| Oftalmologie | `/oftalmologie` |
| Chirurgie Oculară | `/chirurgie-oculara` |
| Optică | `/optica` |
| Pediatrie | `/pediatrie` |
| Info Pacient (group): Cataracta, Glaucom, Strabism, Ochelari de vedere, Lentile de contact | the same dropdown, one section each on `/info-pacient` |
| Two articles under Ochelari de vedere | linked as external from `/info-pacient#ochelari` |

Strabism and Lentile de contact are filled from what Oftalmologie and Home say about them.

## Open placeholders

- Opening hours of the eye clinic and of the optician. Only the paediatric practice publishes hours, and they are shown on its page alone.
- Prices of consultations, frames and lenses.
- Photos and logo: `robots.txt` leaves out `/images/` and `/templates/`, so none was opened, linked or copied. The name is live text and the drawing is ours. The brick red is the colour of the slogan on the home page.
- Legal name and company details.

## Questions for the clinic

- Dr. Alin Ștefănescu-Dima Jr. appears as "medic specialist, asistent universitar" and as "medic primar, șef lucrări". The later grade is shown. Is it current?
- Do all three doctors still see patients here?
- Is the contract with the health insurance house in force, and on what terms are free prescriptions given?
- Are operations still done at the university clinic of the county hospital, with a wait of 7 to 14 days? Which papers are needed now?
- Hospital stay for cataract: "short" on one page, "3-7 days" on another. Shown as short, without a figure. The need for stitches also differs between the pages, so it is left out.
- Which frame brands are in the shop now? They are listed as published, with a request to phone.
- Is the emergency number of the paediatric practice still in use?

## Choices to check

- Nothing on the official pages is dated, so hours, waiting time, insurance and brands come with a request to phone.
- The list of admission papers and the advice on medicines before an operation are linked and not repeated.
- The cataract sheet is a consent form with risk figures. Only its first explanations are summarised; the rest is linked.
- Paediatrics here is general paediatrics. Children's eyesight is under Oftalmologie, and the two pages say so.

## For the next site

- `src/components/Glasses.tsx` is a first screen without photos: the firm's slogan drawn twice in one SVG, blurred behind and sharp inside a `clipPath`. `textLength` fixes the width of each word, so it holds while the font loads.
- Lexend is wide: seven items and a phone number need a breakpoint of 1340 px. The phone number needs `flex: none`: without it the box shrinks and the number sticks out past the page edge, with no horizontal scroll to show it.
- Code base taken from `oculusmed`; the footer now repeats dropdown groups under their own headings.
- `contrast.mjs` reports the words in the drawing, because it does not see the white lens behind them.
