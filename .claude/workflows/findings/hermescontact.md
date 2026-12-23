# hermescontact (HERMES CONTACT SA, Baia Mare)

Built on 23 December 2026 for https://www.hermescontact.ro/ (Romanian only).

## Original menu and where each item went

| Original item | Here |
| --- | --- |
| Home | `/`, the logo and the footer |
| Despre Noi | `/despre-noi` |
| Imobiliare | `/imobiliare`; the headings of the page became the dropdown, with the announced offices added |
| Servicii DDD (Dezinfecție, Dezinsecție, Deratizare, Tarife inside the page) | `/servicii-ddd`, one section each, in the dropdown |
| Portofoliu | `/portofoliu` |
| Galerie Foto (four groups inside the page) | `/galerie-foto`, one section each, in the dropdown |
| Contact | `/contact`, the highlighted button; the form is linked |
| Tur Virtual (side column) | link in the Galerie foto dropdown and at the top of that page |
| Știri (side column) | `/stiri`; each notice and the archive are links |
| Documentație PSI (side column) | footer, "Linkuri utile": link to the company's home page |
| Linkuri utile (side column) | footer |

## Questions for the company

- Which offices are free now, and at what rent?
- What do the rooms for courses and conferences cost?
- What are the office opening hours for rentals?
- From which date do the DDD tariffs apply, and what applies to 50-70, 100-200 and 400-500 mp?
- What is the number of the DDD authorisation?
- Which tenants and clients may be named today?
- Is there an English text for the current services?

## Choices

- Offices carry the date of their notice and a request to phone first, on the home page too.
- Tariffs: the same for each of the three services, so one table by area and one by flat. "Fără TVA" stands in the heading, the transport fee above the tables.
- "Din 1992" instead of a number of years.
- The gallery leaves out photos with other companies' names or close views of people.
- Portfolio: the clients and the companies that started in the building are two separate lists, headed "din lista publicată de firmă".
- The notice about dividends keeps the cash desk's place, hours and the documents needed.
- Colours: the black of the logo and the company's pale yellow; steel blue only for links. Fonts: Sofia Sans, with the condensed cut for headings, close to the company's lettering.
- `public/logo.svg` is traced from the largest published copy. `public/lines.svg` holds its speed lines, used beside the title of the home page and as list marks.
- Changed copies in `public/images/`: the main photo of the building (large file, lower edge cropped) and nine photos of the building with their black margins cropped. All other photos are linked.

## For the next site

- `Plan` in `src/components/Blocks.tsx` draws an office to scale from its area alone: 1rem is one metre, one grid square is 1 mp. It makes sizes easy to compare when no floor plans exist.
- A title with rows only (`.section-head + .rows`) goes side by side from 66rem; it halves the length of pages made of facts.
- Take a free port from the system before `serve.mjs`: `python3 -c "import socket;s=socket.socket();s.bind(('',0));print(s.getsockname()[1])"`.
