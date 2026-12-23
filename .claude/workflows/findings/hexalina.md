# hexalina

Hexalina Com SRL, Baia Mare: adult training. Romanian only. Source: https://hexalina.ro/, read on 22 December 2026.
No `robots.txt` rules, terms page or copyright notice were found.

## Original menu and where each item went

The original is one flat column of ten buttons, in this order.

| Original | Here |
| --- | --- |
| Proiecte POSDRU (links to Proiecte POCU) | Proiecte: `/proiecte-posdru`, `/proiecte-pocu` |
| Index | Acasă |
| Servicii | left out, it has no page |
| Cursuri | Cursuri > Cursuri de calificare, `/cursuri` |
| Cursuri Gratuite | Cursuri > Cursuri gratuite, `/cursuri-gratuite` |
| Galerie foto | `/galerie-foto` |
| Echipa | Despre noi, `/despre-noi#echipa` |
| Parteneri | Despre noi, `/despre-noi#parteneri` |
| Puncte lucru | Despre noi, `/contact#puncte-de-lucru` |
| Contact | `/contact` |
| "Cursuri calificare" link above the text | Cursuri > Cursuri programate, `/cursuri-programate` |
| "Arhiva Evenimente" link on the home page | Proiecte > Arhiva evenimente, `/evenimente` |

The newest project had no menu item of its own; it is now Proiecte > ProfesioNex, `/proiect-profesionex`.

## Choices to confirm with the company

- The 38 courses are grouped in seven fields. The fields are ours; the names are the company's, with diacritics added.
- The logo is the "H" mark from the company's 2024 to 2026 project documents, taken from the vector poster. The mark and the name are placed side by side.
- Photos: cropped from two PDF documents on the company's website (closing conference, study visit). The cut corners repeat the shape of the H.
- The two partner associations and the clients are shown as text, without links.
- Phone 0726 752 446 and the project's e-mail address appear only in ProfesioNex documents. They are not shown as company contacts, because the project has ended.

## Differences between official pages

- Age limit for the data-entry course: 64 on the web page, 65 in the PDF. Not shown; enrolment closed in 2024.
- The item of 26 October 2020 says "first series" in its title and "second series" in its text. Shown as the second.
- The item of 8 November 2019 is titled as a trainer selection, but its text and document describe the launch conference. Shown as the launch.
- The work point is on B-dul Regele Ferdinand; 2024 project documents write "str. Grănicerilor (B-dul Regele Ferdinand)". Both are on the contact page.
- Work points: the contact pages give only Baia Mare; the site description also names three other towns. The home and contact pages say so.
- Registered office: "Griviței 94A" on the contact page, other forms in a 2020 notice. The contact page is used.

## Open placeholders

- Start dates, duration, price, conditions and documents for each course; authorisation number.
- Addresses and phones in Cluj-Napoca, Târgu Lăpuș and Sighetu Marmației.
- Opening hours.
- Photos from courses and exams.
- Documents for the course series announced on 1 October 2020, 26 October 2020 and 18 January 2021. They are listed without a link; a marker below the list names them.

## For the next site

- Project posters as PDF often hold the partners' logos as vectors: `pdftocairo -svg`, then keep the paths inside the logo's box.
- Compare x-ppi and y-ppi in `pdfimages -list`. When they differ, the document stretches the picture, and the extracted file is distorted.
- `[text](address)` in `Md.tsx` stops at the first `)`: encode brackets in file names as `%28` and `%29`.
- Change `events.json`, `courses.json` and `firm.json` for new announcements, courses and contact data. Pages read them from there.
