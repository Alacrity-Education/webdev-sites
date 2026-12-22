# idealconcept

Ideal Concept SRL, Constanța: furniture and upholstery made to order, with a showroom.
Source: https://idealconcept.ro/ (read 22 December 2026). robots.txt allows reading; no terms page.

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

## Open placeholders

- Contact: Sunday hours, company registration data.
- Mobilă la comandă: amount of the advance, usual lead time, delivery outside Constanța.
- Colecția Business and Hol: a description from the company.

## Choices

- Address: the contact page says nr. 44-46, the ordering page nr. 44. The site uses the contact page and says so.
- Hours are from a page last edited in July 2019, conditions (transport, assembly, 24 months) from October 2019.
  Both are shown with the date and a request to phone first, so there is no "open now".
- Office text comes from the home page of the official site.
- Mattress claims about health are left out.
- Photos carry no captions on the source. The alt texts describe only what is visible. No photo is said to be a client's project.

## For the next site

- `src/Header/SiteMenu.tsx` here draws a four-level menu in one panel: a group heading with `href`, and links with `sub`.
  Styles are under `[data-mega]` in `site-menu.css`; `menu-test.mjs` passes.
- WordPress: `/wp-json/wp/v2/media` gives every size of every photo. Use the 1024 px one as the main file and the smaller ones
  in `srcset`; nothing has to be copied.
- Photo grid with upright photos over two rows: `grid-auto-rows` in `cqw` keeps every cell 4:3 (`.photos` in `globals.css`).
- Choose about 12 cells per gallery and link to the full gallery on the official site.
- `crawl.mjs` asks for every size of every linked photo: about 700 requests, 12 minutes. Run it in the background.
