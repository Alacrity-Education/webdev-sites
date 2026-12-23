# romalimenta (www.romalimenta.ro), December 2026

Employers' federation of the food industry, Bucharest. Romanian only. Own components and plain CSS, JSON content
(architecture taken from `site/fonss`, without its member and catalogue filters).

## Original menu and where it went

| Original | Here |
| --- | --- |
| Despre noi > Statut, Structura administrativă, Știri/Noutăți, Reprezentativitate | `/statut`, `/structura`, `/stiri`, `/reprezentativitate`; `/despre-noi` added as the group's own page |
| Membri | `/membri`: 11 associations, 19 companies |
| Proiecte > Riscuri zero, Și eu trăiesc sănătos, RESKILL, ICCEE | `/proiecte` and one page each |
| Promovare export > Târguri, Misiuni economice | sections of `/promovare-export`, plus Târguri anterioare |
| Media > Comunicate de presă, Romalimenta în media | `/media/comunicate-de-presa`, `/media/romalimenta-in-media`; `/media/arhiva` added |
| Teme majore de interes | `/teme-majore-de-interes`: positions, guides, subjects; EU articles from 2012-2016 are in the archive |
| Contact | `/contact` |
| Home links: aderare, guide 1169/2011, manifesto, questions | Highlighted button `/aderare`; guides section; `/intrebari-si-raspunsuri` |
| Footer: Termeni, Confidențialitate și GDPR | External link in the footer |

## Questions for the federation

- What are the fees in force, who is the contact person for joining, and what are the office hours?
- Who are the members of the Consiliul Director, and what is the calendar of future fairs?
- Which positions after February 2022 should be shown, and can the federation send the file of the 2015 recall guide?
- Which are the current projects (Safe2EatEU), what are the period and address of Riscuri Zero, and how should RESKILL be described?

## Facts and choices

- Employees and share come from the 20 November 2024 ruling: 61,824 of 173,237 (35.68%), food and drinks without tobacco. The same ruling also quotes the petitioner's figures that include tobacco; they are not used.
- Legal personality: 27 December 1994, as in the 2024 statute and the 1994 case number.
- Leadership: press release of 19 November 2025 and the official structure page.
- The member page says when the list was read. The split into associations and companies is ours.
- Fees come from the application forms (2014) and are shown with that year.
- Member links go to the member's page on romalimenta.ro; own sites are linked only where the address leads to that member.
- The only committed photos are six member logos with their empty margins trimmed (`public/membri/`). Everything else is linked.

## For the next site

- Seven menu items plus a button need 1240 px: both media queries in `site-menu.css`.
- A trade association's figures can be in the scanned court ruling on representativeness.
- `Figures.tsx` requires a `source`, so no number can be added without one.
- Clean logo tracing: enlarge 12 times, make one mask per colour, run `potrace` on each, and stack the paths in one SVG. A white version for a dark footer then only needs other fills.
- Name the author of every guide offered for download: the 1169/2011 guide carries the federation's name in its file name, but its cover names FoodDrinkEurope and EuroCommerce.
- `joined()` in `src/components/Md.tsx` also keeps "22 decembrie", "Sector 1" and "nr. 49" on one line.
