# pacificstore

Sursa: https://pacificstore.ro/ (prețurile sunt din iunie 2016). Citit la 22–23 decembrie 2026.
`robots.txt`: nicio restricție. Nu există pagină de termeni.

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

Celelalte patru adrese web pe care le menționează firma (piscine-familiale.ro, baie-bucatarie.ro, cazi-baie.ro, hidromasaj-cazi.ro) nu sunt legate. Întrebare: care sunt folosite azi?

## Întrebări pentru firmă

- Care sunt adresele și telefoanele magazinelor de azi? Paginile arată o singură listă, cu rugămintea de a suna înainte.
- Care este prețul actual pentru cada SYM, pentru Indira și pentru Carlita? Prețurile din 2016 cer confirmare la telefon.
- Ce dimensiuni are minipiscina Santorini încastrabilă? Pagina spune „la telefon”.
- Câte sisteme de hidromasaj sunt în ofertă? Sunt descrise 10.
- Ce include prețul căzilor din acril? Scris la `/produse/cazi-acril`: modelele cu preț au hidromasaj.
- Mai pot fi arătate numele clienților de pe fotografiile lucrărilor?

## De completat de firmă

Denumirea completă, codul fiscal, sediul social; zilele de program și magazinele deschise; prețurile actuale și promoțiile valabile; prețuri pentru cabine, paravane, cădițe, sisteme, accesorii, Ruben Design.

## Pentru următorul site

- Când doar unele modele au preț, citiți în fișe ce include prețul și scrieți-l lângă listă.
- „Toate cele 21 **de** modele”: de la 20 în sus se pune „de”.
- Fotografii mici (cel mult 600 px): prima pagină are o suprafață plină de culoare, iar fotografia stă peste valul din siglă.
- `Shapes.tsx`: contururi de căzi la aceeași scară, ca alegere după formă. Bun pentru orice produs ales după gabarit.
- `Cards.tsx` cu `more`: câteva exemple cu fotografie, apoi lista completă pliată.
- Imaginile GIF animate au fost înlocuite cu un cadru fix (`public/images/`).
- Verificați pe planșa de contact numele fiecărei fotografii înainte de a scrie legenda: numărul din adresă nu ajunge.
- `Md.tsx` ține dimensiunile pe un rând; cele cu trei valori se pot rupe doar înaintea ultimei, altfel ies din coloană pe telefon.
