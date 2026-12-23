# sferaid

Prototype for S.C. SFERA ID S.R.L., Iași: gas, heating, sanitary, water and sewage installations. Source: https://sferaid.ro/.

## Original menu and where it went

Flat, seven items, kept in the same order with the same labels.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Obiective | `/despre-noi#obiective` |
| Servicii | `/servicii` |
| Standarde de calitate | `/standarde-de-calitate` |
| Portofoliu | `/servicii#portofoliu`, with a placeholder for the works |
| Contact | `/contact` |

On the home page of the source, outside the menu: the public environmental notice of 1 October 2026 (Asociația de Dezvoltare Intercomunitară "Investiții Rediu-Movileni", gas network in Rediu and Movileni) is a section of the home page, `/#anunt`, with a link to its full text at Gazeta de Mediu. The page does not state a role for the firm in that project. The newsletter sign-up is not carried over, because forms cannot be submitted here.

Outside the menu: the "Solicită ofertă" button led to an offer form. The form stays on the company's site and is linked from `/contact#oferta` and from the red band on the other pages.

## Decisions

- Address with floor and office number: from the footer of the source. Telephone numbers: from its contact page.
- The map link opens the point (coordinates) that the company uses in its own map.
- The certificates and authorisations are headed "din prezentarea firmei", without a year, with a request to ask for those in force.
- The year in codes such as CR9-2010 belongs to the technical prescription, not to the date of an authorisation, so the page does not present it as a date.
- Air conditioning and ventilation: the services page asks visitors to phone for details.
- The slogan under the logo is left out of the menu bar.
- The pages have no photographs until the firm sends its own; the pipes are the only drawing.

## Open placeholders

- Works and beneficiaries, opening hours, tax number and trade register number, certificates and authorisations in force.

## Questions for the firm

- Which works may be shown, with place, year, beneficiary and photographs?
- What are the opening hours?
- What are the tax number and the trade register number?
- Which certificates and authorisations are in force, with number, issuer and validity?
- Which air conditioning and ventilation works does the firm carry out?
- In which towns does the firm work?
- Which telephone number should be shown first?
- How long should the environmental notice of 1 October 2026 stay on the home page, and what is the firm's role in that project?
- Should the newsletter sign-up be kept?
- Can the firm send photographs of its team and works?

## Notes for the next site

- The home page drawing is one SVG: four concentric pipes bend twice and make the S of the logo. The labels are ordinary links with a white background over the pipes, so the list and the drawing share one unit (`--u`, the height of a row). Below 832 px only the lower bend is drawn.
- The round mark of the logo was redrawn from two circles; the letters are traced with `potrace`.
- `public/og.jpg` (1200 x 630) is a capture of the first screen.
