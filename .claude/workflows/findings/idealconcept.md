# idealconcept

Ideal Concept SRL, Constanța: furniture and upholstery made to order, with a showroom.
Source: https://idealconcept.ro/.

## Original menu and where each item went

- Acasa: `/`
- Despre noi: `/despre-noi`
- Colectii: `/colectii`, first item in the dropdown
  - Colectia de zi: `/colectia-de-zi`
    - Living, Livinguri moderne, Livinguri stil clasic: `/living`, `#moderne`, `#clasice`
    - Bucatarie, Bucatarii moderne, Bucatarii stil clasic: `/bucatarie`, `#moderne`, `#clasice`
    - Camere de tineret: `/camere-de-tineret`
    - Canapele, moderne, clasice, sistem extensie Relaxa, sistem extensie Nova: `/canapele`, `#moderne`, `#clasice`, `#sistem-relaxa`, `#sistem-nova`
    - Fotolii: `/fotolii`
    - Coltare (group and page), Coltare extensibile: `/coltare`, `#extensibile`
    - Mese, Mese dining si bucatarie, Masute de cafea, Sistem extensie semiautomat: `/mese`, `#dining`, `#masute-de-cafea`, `#sistem-semiautomat`
    - Scaune: `/scaune`; Hol: `/hol`
  - Colectia de noapte: `/colectia-de-noapte`
    - Dormitoare, moderne, stil clasic: `/dormitoare`, `#moderne`, `#clasice`
    - Paturi tapitate: `/paturi-tapitate`; Dressinguri: `/dressinguri`
  - Colectia Business: `/colectia-business`; Colectia Office: `/colectia-office`
- Servicii: `/servicii`
- Mobila la comanda: `/mobila-la-comanda`
- Contact: `/contact`, the highlighted button
- Footer, Politică de confidențialitate: link to the official page

## Questions for the company

- Which Sunday hours apply, and what are the company registration data?
- Mobilă la comandă: what is the amount of the advance, the usual lead time, and is there delivery outside Constanța?
- How should Colecția Business and Hol be described?
- Which hours and conditions apply now?

## Choices

- Question for the company: is Strada Ștefan cel Mare nr. 44-46 the full address of the showroom? The site uses it.
- Hours, conditions and appliances are shown with their date and a request to phone first; there is no "open now".
- The footer names the domain of the company as plain text.
- The alt texts describe only what is visible. No photo is said to be a client's project.

## For the next site

- `src/Header/SiteMenu.tsx` here draws a four-level menu in one panel: a group heading with `href`, and links with `sub`.
  Styles are under `[data-mega]` in `site-menu.css`; `menu-test.mjs` passes.
- WordPress: `/wp-json/wp/v2/media` gives every size of every photo. Use the 1024 px one as the main file and the smaller ones
  in `srcset`; nothing has to be copied.
- Photo grid with upright photos over two rows: `grid-auto-rows` in `cqw` keeps every cell 4:3 (`.photos` in `globals.css`).
- Choose about 12 cells per gallery and link to the full gallery on the official site.
- `crawl.mjs` asks for every size of every linked photo: about 700 requests, 12 minutes. Run it in the background.
