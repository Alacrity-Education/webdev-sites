# bibliotecapetrila

Biblioteca Orășenească „Gheorghe Ittu” Petrila (Hunedoara). Existing website: https://bibliotecapetrila.blogspot.com,
the library's own blog. Read on 22 December 2026. Romanian only (the Translate widget is not a second version).

## Sources

- `robots.txt` of the blog allows everything except `/search` (labels) and `/share-widget`. The post and page feeds give all 141 posts and 9 pages.
- Everything on the site comes from the blog. The town hall's website, which the blog links to, does not allow our agents and was not opened.
- The blog sends readers to Facebook, facebook.com/biblioPetrila, for news. The site does the same on the first page. Facebook was not opened.

## Original menu and where each item went

The original menu is flat, with nine items. Order and labels are kept; related pages were grouped to get to five items and a button.

| On the blog | Here |
| --- | --- |
| Acasa (posts) | The logo leads home; 12 posts retold under Activități > Din blogul bibliotecii, linked to the originals |
| Despre noi | Despre noi > Pe scurt, Premii și distincții, Filiala Cimpa; Cine a fost Gheorghe Ittu (from the July 2019 post) |
| „SPIRIDUȘII POVEȘTILOR” | Activități > „Spiridușii poveștilor”: how a meeting went, without the diary of episodes |
| Donatori | Donatori și voluntari: institutions listed here, the people's names stay on the blog (link) |
| Voluntari | Same page, section Voluntari |
| Jurnal | Jurnal: excerpts, with a link to the whole text |
| (Mini)Curs IT | Servicii > (Mini)Curs IT, rearranged by task |
| Un utilizator... | A section of Jurnal without the person's name, linked to the blog |
| Orar&Contact | The highlighted button, Orar și contact |
| ZIUA VIDEO (not in the menu) | Activități > Ziua Video |
| Sidebar "Citește online" | Servicii > Citește online: Povești pentru copii and Scribd. Biblioteca Digitală a Bucureștilor and iBookSquare are not carried over |

Left out: blog list, page view counter, translate widget, motto, the librarian's personal Facebook page.

## Questions for the library

- Which hours apply? Those of the contact page are used; the site shows the month and asks readers to confirm.
- Which phone number applies? 0354 882 088, from the contact page, is used.
- In which year was the library founded? 2001 is used.
- What are the present hours of the Cimpa branch?
- Are the joining conditions of the posts of November 2017 and February 2018 current? They are labelled with their source.
- Activities scheduled now; do "Spiridușii poveștilor" and "Pagini de poveste" continue?
- Loan period, number of books, extensions, catalogue, fees?
- Number of computers now, printing and scanning, course enrolment?
- Holiday hours, entrance and step-free access?
- Current number of volumes and readers, the team?
- Which parks have the mini-libraries; which donated books are welcome; how to volunteer?

Legal holidays and weekends are counted as closed in "Deschis acum".

## For the next site

- Romanian hyphens: `tie()` in `src/components/Text.tsx` keeps "s-au" and "într-o" on one line for all page text.
- Check the footer between 700 and 1100 px: a long e-mail address broke before its last letter at 768 px.
- The code started from `site/bibliotecajibou`. `WeekHours` now groups equal days by itself, so it works for any week.
- `scoala-noastra.webp` and `umbre-din-trecut.webp` in `public/img` are cropped copies (one straightened) of scans of book covers. `"whole": true` in a media file keeps a cover uncropped in cards.
- The logo was published at 375 px. Its house and book are straight lines and simple curves, so they were redrawn by hand from an enlargement and compared with it; the lettering is set in the site's typeface.
- The row of six little libraries on the footer repeats the logo's shape and the six the town received in 2021.
- The painted mini-library was the best photo without people. Most photos of activities show children.
