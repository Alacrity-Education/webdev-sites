# optimaticsolutions (OPTIMATIC SOLUTIONS SRL, Ploiești)

Source: https://optimaticsolutions.ro/, read on 23 December 2026. Romanian and English, five pages each, plus one PDF
(the integrated management manual, edition 4, 15 April 2013). No robots.txt, no terms page, only a copyright line.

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

## Where official pages differ, and what is used here

The web pages give authorisations from 2009 and 2010; the manual of April 2013 gives newer ones. The manual is used, with its date.

| Item | Web pages | Manual, used here |
| --- | --- | --- |
| VOC inspection | Ordin MEF 553/2008 | Ordin MEF 150.590 / 13.03.2013 |
| ISCIR RADTE | PL/CR4/..., 26.07.2010 | DISPR/CR4/..., 04.04.2013 |
| INSEMEX | GANEx.Q.2009.(24)12.0750 | GANEx.Q.2012.(21)12.0932 |
| ISU, alarm and extinguishing | 1777 and 1776 of 2009 | 2339 and 2332 of 13.06.2012 |
| Domains | CAEN 2007 (CA 11, DF 23 and so on) | CAEN rev. 2 (06, 19 and so on) |

- MEF is spelled out as on the English authorisations page (Ministry of Economy and Finance).
- Checks and expertise: "HG 95/1999" and "OG 95/1999" both appear. OG is used.
- Code 26 is in the manual's table, but its lists of checks and expertise name only 2651, so only 2651 is shown.
- Works: the web list plus the five the manual adds. Clients: the web list plus OSCAR Downstream from the manual; TECON is listed once.
- Detail design to EN 14015 and EN 13445 is only on the web pages, ENVID and pipeline repairs only in the manual. All are kept.
- "International experience" is only in the English text and is left out.

## Placeholders for the company

- Certificates and authorisations in force, with number, date and validity.
- Works after 2013, with years and photos.
- Office hours.

## Left out on purpose

- The second office in the manual: it is not on the contact page.
- Names of staff, account number and outside contacts in the manual. The two names on the contact page are kept.
- ISO 50001: the manual refers to it but does not list it among the certificates.
- Software versions (2008 to 2011).

## For the next site

- Structure from `greenseas` (two languages, JSON blocks, plain CSS), with Romanian at the root and English under `/en`.
- `Scheme`: one line drawing with a layer per discipline. Radio buttons and `:has()` colour the chosen layer, without a script.
  On phones the drawing is twice as wide as the screen and slides to the chosen part.
- The only photo is a very pale page background. A copy with the contrast raised (`magick -level 56%,96% -gamma 0.62`) is in `public/images/`.
- Logo: arcs redrawn from the pixels of a 92 px GIF, letters traced with `potrace` from a 400 px one.
