# teatrultudorvianu: Teatrul „Tudor Vianu” Giurgiu

Source: https://www.teatrultudorvianu.ro/ (Romanian only), read on 22 December 2026.
Built with plain React and one stylesheet, in the manner of `site/teatruldavila`.

## Original menu and where it went

| Original | Here |
| --- | --- |
| Acasă | the logo |
| Spectacole: Evenimente Viitoare, Program, Bilete | Spectacole: Toate spectacolele, Evenimente viitoare (`/program`), Program decembrie 2026 (`/program#decembrie-2026`), Bilete, Regulament (was in the footer) |
| Despre noi: Artiști colaboratori ai teatrului, Echipa administrativă și tehnică, Istoric, Parteneri, Contact | the same, plus "Informații publice": Transparență (was in the footer), Posturi vacante |
| Play Giurgiu: 2026, 2025, 2024 | one page, a section per edition |
| Halloween: Casa Groazei 2024, 2023, 2022 | one page; 2026 added from its event page |
| Moș Crăciun: 2024, 2023, 2022 | one page; 2026 and 2025 added |
| Escape Room | `/escape-room`, with its terms |
| Anunțuri: Arhivă | `/anunturi`; the archive links to the official site |
| Footer: Politică de confidențialitate, Cookie | external links in the footer |

## Open placeholders

- Age for every show and the duration of every show except "Cifre". The calendar slot is shown and named as such.
- Programme after 18 December 2026.
- Halls for the September–November dates; the hour of two dates (Bremen Superstar, 23 October; Piticii Detectivi, 25 November).
- Results of the contest "Curat murdar, coane Fănică!".
- Programme of Play Giurgiu 2026.
- Escape Room: minimum age (6 or 7) and team size (2–5 or 2–4).
- Purchases over 5,000 euro and the decision-making documents: headings without files on the official page.

## Where official pages differ

- "Vineri 13" on 9 December and "Oscar și Tanti Roz" on 17 December are cancelled in the events calendar. The monthly poster leaves out the first and shows the second as sold out. Both are marked "Anulat", with a note.
- "Și fluturii sunt liberi": the show page says 5 November, the calendar 27 October. Both listed, with a note.
- Contest calendar: the home page and the poster (deadline 24 November) are used, not the first article (10 November).
- Reservations: 0760 262 906 (Bilete, Contact). 0753 116 156 is the Escape Room number; the official footer also gives it for reservations, said on the contact page.
- Ana Sivu-Daponte: "Manager" on the team page, "Manager interimar" on the autumn 2026 posters. Said on the team page.

## For the next site

- Wix event pages do not say in their text that an event is cancelled. Read `eventStatus` in the page's structured data for every date (`EventCancelled`).
- Prices and hours of past events were only on posters. Small copies are quick to read: `/v1/fit/w_1000,h_1000,al_c,q_85/<file>`.
- On Wix, `/v1/fit/w_720,h_3000,al_c,q_80/<file>` gives an exact width, good for `srcset`. PNG files stay heavy (over 1 MB at 900 px), so those got a webp copy in git.
- `useNow() ?? <day the site was read>` makes the static page mark past dates correctly before JavaScript runs.
- bilete.ro refuses Claude in `robots.txt`. Its pages were not opened; the links are those of the theatre's own site.
