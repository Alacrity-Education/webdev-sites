# optimaticsolutions (OPTIMATIC SOLUTIONS SRL, Ploiești)

Source: https://optimaticsolutions.ro/, read on 23 December 2026. Romanian and English, five pages each, plus one PDF
(the integrated management manual, edition 4, 15 April 2013).

## Original menu and where each item went

The original menu is flat, so this one is flat too, with the same order and labels, in both languages.

| Original | Here |
| --- | --- |
| Prima Pagina / Home | `/`, `/en` |
| Activitate / Activity | `/activitate`, `/en/activity` (services, works, software) |
| Autorizari / Authorisations | `/autorizari`, `/en/authorisations` |
| Beneficiari / Clients | `/beneficiari`, `/en/clients` |
| Contact | `/contact`, `/en/contact`, the highlighted button; the form is a link to the official page |
| Manual (PDF, linked on the home page) | linked from the authorisations pages |
| Flags | the RO / EN link, always to the same page in the other language |

## Sources used

Authorisations, domains and codes come from the manual of April 2013, shown with its date:

- VOC inspection: Ordin MEF 150.590 / 13.03.2013
- ISCIR RADTE: DISPR/CR4/..., 04.04.2013
- INSEMEX: GANEx.Q.2012.(21)12.0932
- ISU, alarm and extinguishing: 2339 and 2332 of 13.06.2012
- Domains: CAEN rev. 2 (06, 19 and so on)

- MEF is spelled out as on the English authorisations page (Ministry of Economy and Finance).
- Checks and expertise: OG 95/1999.
- Code 2651 is shown for checks and expertise.
- Works: the web list plus five from the manual. Clients: the web list plus OSCAR Downstream from the manual; TECON is listed once.
- Detail design to EN 14015 and EN 13445, ENVID and pipeline repairs are all kept.
- "International experience" is not used.

## Questions for the company

- Which certificates and authorisations are in force, with number, date and validity?
- Which works were done after 2013, in which years, and can the company send photos?
- What are the office hours?

## Left out on purpose

- The second office of the manual.
- Names of staff, account number and outside contacts in the manual. The two names on the contact page are kept.
- ISO 50001.
- Software versions.

## For the next site

- Structure from `greenseas` (two languages, JSON blocks, plain CSS), with Romanian at the root and English under `/en`.
- `Scheme`: one line drawing with a layer per discipline. Radio buttons and `:has()` colour the chosen layer, without a script.
  On phones the drawing is twice as wide as the screen and slides to the chosen part.
- The photo is a very pale page background. A copy with the contrast raised (`magick -level 56%,96% -gamma 0.62`) is in `public/images/`.
- Logo: arcs redrawn from the pixels of a 92 px GIF, letters traced with `potrace` from a 400 px one.
