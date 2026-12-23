# pacificstore

Sursa: https://pacificstore.ro/ (paginile interioare actualizate la 19 iunie 2016, prima pagină la 10 aprilie 2016). Citit la 22–23 decembrie 2026.
`robots.txt`: nicio restricție. Nu există pagină de termeni, subsolul are doar „©Copyright 2016 Pacific®”.

## Meniul original și unde a ajuns fiecare element

- Despre noi → `/despre-noi`
- Produse (grup; pagina proprie „Toate produsele”, `/produse`)
  - Cazi acril → `/produse/cazi-acril`, cu șase forme; fișele celor 65 de modele sunt legături spre site-ul oficial
  - Cabine de dus Radaway → `/produse/cabine-de-dus-radaway`
  - Paravane cazi Radaway → `/produse/paravane-cazi-radaway`
  - Minipiscine (3 pagini) → `/produse/minipiscine`; pagina 3, accesorii, e legătură spre site-ul oficial
  - Piscine → `/produse/piscine`, cu kiturile și grupurile de filtrare
  - Amenajari → `/produse/amenajari`
  - Amenajari firme → `/produse/amenajari-firme`
  - Cazi Acrylic Stone (3 pagini) → `/produse/cazi-acrylic-stone`
  - Cadite dus compozit → `/produse/cadite-dus-compozit`
  - Ruben Design (6 subpagini) → `/produse/ruben-design`; galeriile sunt legături spre site-ul oficial
- Caracteristici (grup; pagina proprie `/caracteristici`)
  - Acril sanitar → `/caracteristici/acril-sanitar`
  - Cromoterapia → `/caracteristici/hidromasajul#cromoterapia`
  - Hidromasajul → `/caracteristici/hidromasajul`
  - Sisteme hidromasaj → `/caracteristici/sisteme-hidromasaj`
  - Accesorii → `/caracteristici/accesorii`
  - Accesorii intretinere → `/caracteristici/accesorii#intretinere`
- Promo → `/promo`
- Contact → `/contact`

Celelalte patru adrese web pe care le menționează firma (piscine-familiale.ro, baie-bucatarie.ro, cazi-baie.ro, hidromasaj-cazi.ro) nu sunt legate: nu s-au putut deschide la 23 decembrie 2026.

## Surse care nu se potrivesc între ele

- Adrese: pagina de contact are București (Bd. Timișoara 104 A), Bacău, Iași, Cluj, Timișoara. „Despre noi” are București (Hrisovului 2A), Bacău, Iași (alt telefon), Piatra Neamț. Folosită: pagina de contact; diferențele sunt la `/contact#de-confirmat`.
- Cada SYM: 3.700 euro pe Promo (iunie), 3.400 euro pe prima pagină (aprilie). Ambele sunt pe `/promo`.
- Sisteme de hidromasaj: 9 sau 10. Folosit: 10, câte sunt descrise.
- Minipiscina Rodos: „185.00 lei” în listă, 18.500 RON în fișă. Santorini încastrabilă: două dimensiuni în aceeași fișă.
- Căzile din acril cu preț au hidromasajul în dotarea din fișă; cele fără preț sunt simple. Scris la `/produse/cazi-acril`, ca prețurile să nu fie citite ca preț de cadă simplă.
- Carlita, 1.850 lei: arătat ca publicat, cu cererea de a fi confirmat.
- Căzile Acrylic Stone din prima listă au „cm” lângă valori în milimetri.

## De completat de firmă

Denumirea completă, codul fiscal, sediul social; zilele de program și magazinele deschise; prețurile actuale și promoțiile valabile; prețuri pentru cabine, paravane, cădițe, sisteme, accesorii, Ruben Design.

## Pentru următorul site

- Când doar unele modele au preț, citiți în fișe ce include prețul și scrieți-l lângă listă.
- „Toate cele 21 **de** modele”: de la 20 în sus se pune „de”.
- Fotografii mici (cel mult 600 px): prima pagină are o suprafață plină de culoare, iar fotografia stă peste valul din siglă.
- `Shapes.tsx`: contururi de căzi la aceeași scară, ca alegere după formă. Bun pentru orice produs ales după gabarit.
- `Cards.tsx` cu `more`: câteva exemple cu fotografie, apoi lista completă pliată.
- Imaginile GIF animate au fost înlocuite cu un cadru fix (`public/images/`).
- Verificați pe planșa de contact numele fiecărei fotografii înainte de a scrie legenda: numerotarea poate avea goluri.
- `Md.tsx` ține dimensiunile pe un rând; cele cu trei valori se pot rupe doar înaintea ultimei, altfel ies din coloană pe telefon.
