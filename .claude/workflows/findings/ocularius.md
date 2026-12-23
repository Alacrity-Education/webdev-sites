# ocularius

Official website: https://ocularius.ro/ (read 23 December 2026, Romanian only, no ban on reuse).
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

Strabism and Lentile de contact use the texts of Oftalmologie and Home.

## Open placeholders

- Opening hours of the eye clinic and of the optician. The hours of the paediatric practice are on its page.
- Prices of consultations, frames and lenses.
- Photos and logo from the clinic. `robots.txt` closes `/images/`, `/templates/`, `/media/` and `/components/`, so nothing in them was opened, linked or copied. The name is live text and the drawing is ours. The brick red is the colour of the slogan.
- Legal name and company details.

## Questions for the clinic

- Which doctors see patients now, and with which grades?
- Is the contract with the health insurance house in force, and on what terms are free prescriptions given?
- Where are operations done, how long is the wait, how long is the stay, and which papers are needed?
- Which frame brands are in the shop?
- Which emergency number should the paediatric practice show?

## Choices

- Hours, waiting time, insurance, free prescriptions, doctors and brands come with a request to phone.
- The later grade is shown for Dr. Ștefănescu-Dima Jr.; the hospital stay for cataract is described as short, without a figure.
- The admission papers and the advice on medicines before an operation are linked, because a medical instruction should have one source.
- The first explanations of the cataract sheet are summarised; the rest is linked.
- Paediatrics here is general paediatrics. Children's eyesight is under Oftalmologie, and the two pages say so.

## For the next site

- `src/components/Glasses.tsx` is a first screen without photos: the slogan in one SVG, inside a `clipPath` with the shape of the lenses. `textLength` fixes the width of each word, so it holds while the font loads. Test with `getExtentOfChar` and `isPointInFill` that every letter, with its accents, lies inside a lens, and read the share picture letter by letter.
- Lexend is wide: seven items and a phone number need a breakpoint of 1340 px. The phone number needs `flex: none`: without it the box shrinks and the number sticks out past the page edge, with no horizontal scroll to show it.
- Code base taken from `oculusmed`; the footer now repeats dropdown groups under their own headings.
- `contrast.mjs` reports the words in the drawing, because it does not see the white lens behind them.
