# oneplast

Prototype for ONEPLAST S.R.L., Băbeni (Vâlcea): PVC windows and doors from Klass profiles.
Source: https://oneplast.ro/ and https://calculator.oneplast.ro/, read on 23 December 2026. Romanian; the original also has English and Italian versions at their own addresses.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Produse | `/produse`; now a menu group with the three systems, which the original lists in its footer |
| One 4, One 6, One 6Plus (footer) | `/produse/one-4`, `/produse/one-6`, `/produse/one-6-plus` |
| The six text tabs repeated on each product page | `/produse/materiale-si-intretinere`, once |
| Galerie Foto (home page) | `/galerie`, five of the photos on the home page |
| Produse & servicii (home page and `/servicii/`) | home page, "De la alegere la montaj" |
| Certificari | `/certificari`; the three documents are named, on request |
| Cariere | `/cariere`; the page with the CV form is named in plain text |
| Contact | `/contact`; the page with the form is named in plain text |
| Calculator Prețuri | the highlighted button, linked and not copied |
| Politica de confidentialitate | no form here collects data, so there is no link |
| Blog | left out |

## Questions for the firm

- Where can customers visit: str. Uzinei nr. 65, or another address?
- Which hardware is standard, and which brands can be chosen?
- Up to which thickness of glass does each system go?
- Is One 6 Plus also offered through the calculator?
- Which certificates are in force, for the profiles and for the finished windows?
- Which colours are available, with names and samples?
- Which jobs are open?
- In which area does the firm deliver and fit, and how long does an order take?
- What does the 3-year guarantee cover?
- Are English and Italian pages wanted here too?

## Choices

- Colours from the logo: blue, orange, a pale tint of the blue. The arc under the name in the logo is the only motif.
- The logo and the arc are traced from the published file (`public/logo.svg`, `logo-white.svg`, `arc.svg`).
- First picture: the firm's own lorry loaded with frames. It is linked; the share picture is a crop of it.
- `src/components/Chambers.tsx` draws the depth of a profile to scale and the number of chambers. It says that the shape is schematic.
- All figures of the systems are in `content/globals/systems.json`: cards, comparison and product pages read the same values.
- What class A and class B mean comes from the two profile certificates.
- Certificates are shown with their dates, as documents of the profile maker, with a request to ask for the current ones.
- One 6 Plus leads to the phone and the offer request: the calculator lists Klass 400 and Klass 600.
- The official address is plain text on every page and no document or photo links to it. Photos are shown from their address there.

## For the next site

- A logo published as a large transparent PNG traces well with one mask for each colour: under 10 KB instead of 200 KB.
- WordPress keeps a 768 px copy of each photo; its address is in the `srcset` of the original page. Put it in the media record as `small`.
- In a table that stacks on phones, wrap the value of each cell in one element. Without it, a grid cell with several lines leaves empty rows.
