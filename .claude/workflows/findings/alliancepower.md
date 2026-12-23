# alliancepower

Source: https://www.alliancepower.ro/ (Romanian only: home page and four pages; read in December 2026).

## Menu

The original menu is flat, so this one is too. Same labels and order.

| Original | Here |
| --- | --- |
| home icon | `/` ("Acasă"): the four boxes of every original page (consultanță, proiectare, execuție, obținere avize) lead to their part of `/servicii` |
| Despre noi | `/despre-noi`: text about the firm, `#atestate` |
| Servicii | `/servicii`: all fifteen services of the original list, by kind: `#consultanta`, `#proiectare`, `#executie`, `#avize`, `#verificari` |
| Portofoliu | `/portofoliu`: all names, in alphabetical order |
| Contact | the highlighted button, `/contact`. The form is linked, not copied |

## Placeholders

- `/despre-noi`: number and validity of the ANRE attestations and of the ISO 9001 certificate
- `/portofoliu`: photos, year and short description of a few works
- `/contact`: working hours, CUI and trade register number

## Questions for the firm

- Which ANRE attestations and which ISO 9001 certificate are in force now?
- For which network operators do you obtain permits?
- In which area do you work?
- Which clients and works should stand first in the portfolio? Is "Fondul de Garantare a Creditului Rural I.F.N. SA" one client, as shown here?
- Are there own photos of works?

## Choices

- The table "La ce tensiune lucrăm" is built only from the texts of the three attestations: B (0,4 kV, design and execution), C1A (design) and C2A (execution), 0,4–20 kV and substations up to 20 kV.
- `/servicii` adds two lines to the original list, both from the texts of the attestations: design of 0,4 kV installations and connections (B) and execution of 0,4–20 kV lines (C2A). The home page names both.
- "Verificări și reparații" is our heading for three services that fit none of the four original boxes.
- Names in the portfolio are written in lower case with diacritics where the word is certain. No count of clients.
- Photo: the pylons from the home page, linked, with a neutral alt text and no caption. The pictures of solar collectors and wind turbines are left out, because no service matches them.
- `public/og.jpg` is a capture of the home page.

## For the next site

- Logo: a drawing made of one line can be redrawn by hand as SVG strokes from the enlarged picture; cleaner than a trace. The cable of the logo returns in the contact band (`src/blocks/Call.tsx`).
- A photo only 960 px wide works as a wide picture inside the text column (1216 px), not across the whole screen.
- Asap has a width axis (`axes: ['wdth']`, then `font-stretch`), so one family gives both text and narrow headings.
- Four short menu items and a button fit from 960 px.
