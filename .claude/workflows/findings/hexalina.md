# hexalina

Hexalina Com SRL, Baia Mare: adult training. Romanian only. Source: https://hexalina.ro/, read on 22 December 2026.

## Original menu and where each item went

The original is one flat column of ten buttons, in this order.

| Original | Here |
| --- | --- |
| Proiecte POSDRU (links to Proiecte POCU) | Proiecte: `/proiecte-posdru`, `/proiecte-pocu` |
| Index | Acasă |
| Servicii | not carried over |
| Cursuri | Cursuri > Cursuri de calificare, `/cursuri` |
| Cursuri Gratuite | Cursuri > Cursuri gratuite, `/cursuri-gratuite` |
| Galerie foto | `/galerie-foto` |
| Echipa | Despre noi, `/despre-noi#echipa` |
| Parteneri | Despre noi, `/despre-noi#parteneri` |
| Puncte lucru | Despre noi, `/contact#puncte-de-lucru` |
| Contact | `/contact` |
| "Cursuri calificare" link above the text | Cursuri > Cursuri programate, `/cursuri-programate` |
| "Arhiva Evenimente" link on the home page | Proiecte > Arhiva evenimente, `/evenimente` |

The newest project is at Proiecte > ProfesioNex, `/proiect-profesionex`.

## Choices to confirm with the company

- The 38 courses are grouped in seven fields. The fields are ours; the names are the company's.
- The logo is the "H" mark from the company's 2024 to 2026 project documents, taken from the vector poster. The mark and the name are placed side by side.
- Photos: cropped from two PDF documents on the company's website (closing conference, study visit). The cut corners repeat the shape of the H.
- The two partner associations and the clients are shown as text, without links.
- Contacts from the ProfesioNex documents are not shown as company contacts.

## Questions for the firm

- Which postal form of the Baia Mare address should be used: B-dul Regele Ferdinand or str. Grănicerilor?
- Are the work points in Cluj-Napoca, Târgu Lăpuș and Sighetu Marmației open, and at which addresses and phones?
- What is the full address of the registered office? The one on the contact page is used.
- Was the group of 26 October 2020 the second series? It is listed as the second.
- Which start dates, duration, price, conditions, documents and authorisation number apply to each course?
- Which opening hours apply?
- Can the firm send photos from courses and exams?
- Can the firm send the documents for the course series announced on 1 October 2020, 26 October 2020 and 18 January 2021? A marker below the list names them.

## For the next site

- Project posters as PDF often hold the partners' logos as vectors: `pdftocairo -svg`, then keep the paths inside the logo's box.
- Compare x-ppi and y-ppi in `pdfimages -list`. When they differ, the document stretches the picture, and the extracted file is distorted.
- `[text](address)` in `Md.tsx` stops at the first `)`: encode brackets in file names as `%28` and `%29`.
- Change `events.json`, `courses.json` and `firm.json` for new announcements, courses and contact data. Pages read them from there.
