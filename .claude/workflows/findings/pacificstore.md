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

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/globals/contact.json`
  - Program publicat: 7–21, fără zilele săptămânii.
- `content/pages/caracteristici--accesorii.json`
  - [Toate accesoriile](https://pacificstore.ro/html/accesorii.html) și [piesele sistemelor de hidromasaj](https://pacificstore.ro/html/cazi_accesorii.html), pe site-ul oficial.
  - Site-ul oficial nu publică prețuri pentru accesorii și produse de întreținere.
- `content/pages/caracteristici--sisteme-hidromasaj.json`
  - Sursa: [pagina oficială](https://pacificstore.ro/html/sisteme_hidro.html), 19 iunie 2016, cu imagini pentru fiecare sistem. Unele pagini ale firmei vorbesc de 9 sisteme; al zecelea a fost adăugat ulterior.
  - Pagina oficială a sistemelor nu dă prețuri separate.
- `content/pages/contact.json`
  - 7–21 (publicat în 2016, fără zilele săptămânii; sunați înainte)
  - Sursa: [pagina oficială de contact](https://pacificstore.ro/html/contact.html), actualizată la 19 iunie 2016.
  - Pagina oficială „Despre noi” are altă listă de magazine decât pagina de contact. Înainte de drum, sunați la [0722 202 178](tel:+40722202178).
  - Zilele de lucru ale fiecărui magazin, denumirea completă, codul fiscal și sediul social nu sunt pe site-ul oficial.
- `content/pages/despre-noi.json`
  - Denumirea completă, codul fiscal, sediul social și anul înființării nu sunt pe site-ul oficial.
- `content/pages/home.json`
  - Spuneți modelul sau forma, dimensiunea locului și dacă doriți hidromasaj. Program publicat: 7–21, fără zilele săptămânii.
- `content/pages/produse--amenajari.json`
  - Firma spune că are personal calificat în Austria și Germania și utilaj dedicat materialelor compozite. Unele faze se pot executa la fața locului.
- `content/pages/produse--cabine-de-dus-radaway.json`
  - Sticlă de 8 mm. Pe stânga sau pe dreapta. Combinația 140 × 100 nu apare în fișă.
  - Date din fișele oficiale, actualizate la 19 iunie 2016. Lista oficială are și „Eos, model 1”, a cărui [fișă](https://pacificstore.ro/html/eos_1.html) repetă descrierea gamei Carena.
  - Site-ul oficial nu publică prețuri pentru cabinele de duș.
- `content/pages/produse--cadite-dus-compozit.json`
  - Site-ul oficial nu publică prețuri, dimensiuni maxime sau termene pentru cădițe.
- `content/pages/produse--cazi-acril.json`
  - Căzi de baie din acril sanitar: drepte, semirotunde, de colț, rotunde, ovale și pentru două persoane. 65 de modele cu dimensiuni și prețuri publicate în 2016.
  - Contururi simplificate, la aceeași scară. Prețurile sunt cele afișate pe pacificstore.ro, pe pagini actualizate la 19 iunie 2016. Sunați pentru prețul și stocul de azi.
  - Dimensiuni în mm: lungime × lățime × înălțime, unde e publicată. Codul duce la fișa oficială.
  - Preț publicat
  - Prețul publicat pentru Carlita (1.850 lei), din lista completă, e mult sub cel al modelelor asemănătoare: confirmați-l la telefon.
  - Dimensiuni în mm: lungime × lățime × înălțime, unde e publicată. Codul duce la fișa oficială.
  - Preț publicat
  - Dimensiuni în mm: lungime × lățime × înălțime, unde e publicată. Codul duce la fișa oficială.
  - Preț publicat
  - Dimensiuni în mm: lungime × lățime × înălțime, unde e publicată. Codul duce la fișa oficială.
  - Preț publicat
  - Dimensiuni în mm: lungime × lățime × înălțime, unde e publicată. Codul duce la fișa oficială.
  - Preț publicat
  - Dimensiuni în mm: lungime × lățime × înălțime, unde e publicată. Codul duce la fișa oficială.
  - Preț publicat
  - Multe dintre aceste fișe afișează garanție 10 ani pentru căzile din acril și 2 ani pentru sisteme. Fișele modelelor cu preț nu afișează garanția: întrebați la comandă.
- `content/pages/produse--cazi-acrylic-stone.json`
  - Căzi de baie din Acrylic Stone, de sine stătătoare sau la comandă: 49 de modele cu dimensiuni, 26 cu prețuri publicate în 2016.
  - Căzi cu preț publicat
  - Prețurile sunt cele afișate pe pacificstore.ro, pe pagini actualizate la 19 iunie 2016. Sunați pentru prețul și stocul de azi. Prețurile sunt în euro, fără TVA.
  - Fotografiile tuturor modelelor: [lista oficială](https://pacificstore.ro/html/cazi_compozit2.html).
  - Căzi fără preț publicat
  - Lista oficială scrie „cm”, dar valorile sunt în milimetri.
  - Fotografii: [lista oficială](https://pacificstore.ro/html/cazi_compozit.html). La comandă se fac și [căzi drepte de orice dimensiune](https://pacificstore.ro/html/cada_compozit.html), cu sau fără hidromasaj, și lavoare de baie.
- `content/pages/produse--minipiscine.json`
  - Minipiscine cu hidromasaj de la 3 la 20 de persoane: dimensiuni, jeturi, volum și prețuri publicate în 2016.
  - Prețurile sunt cele afișate pe pacificstore.ro, pe pagini actualizate la 19 iunie 2016. Sunați pentru prețul și stocul de azi.
  - La Miami, Rodos și Santorini încastrabilă, fișele spun că prețul de 18.500 lei include TVA și transportul în orice localitate din țară și că garanția e de 3 ani (2016). La Rodos și Santorini încastrabilă, varianta din stoc avea în plus 200 de dolari pentru culoare și 70 pentru leduri. La Santorini supraterană, fațada, treptele și prelata se plătesc separat. În lista oficială, prețul pentru Rodos apare „185.00 lei”; am folosit prețul din fișă.
  - Sursa: [lista oficială](https://pacificstore.ro/html/minipiscine.html), 19 iunie 2016. Pagina de promoții descrie o altă variantă „Pacific”, cu diametrul de 206 cm: întrebați care e disponibilă.
  - Jeturi, lămpi și filtre: [accesorii pentru minipiscine, pe site-ul oficial](https://pacificstore.ro/html/minipiscine_accesorii.html).
- `content/pages/produse--paravane-cazi-radaway.json`
  - Date din fișele oficiale, actualizate la 19 iunie 2016. Schițele tehnice sunt în [lista oficială](https://pacificstore.ro/html/paravane_cazi_radaway.html).
  - Site-ul oficial nu publică prețuri pentru paravane.
- `content/pages/produse--piscine.json`
  - Preț publicat pe pagina oficială, actualizată la 19 iunie 2016.
  - Fiecare kit are și proiector subacvatic de 300 W, scară din inox, aspirator și perie. [Lista completă, pe site-ul oficial](https://pacificstore.ro/html/piscine_acessorii.html).
  - Preț publicat pe pagina oficială, actualizată la 19 iunie 2016.
  - [Caracteristici tehnice, pe site-ul oficial](https://pacificstore.ro/html/grupfiltrare.html).
- `content/pages/produse--ruben-design.json`
  - Titlurile duc la galeriile de pe site-ul oficial.
  - Site-ul oficial nu publică prețuri pentru aceste produse.
- `content/pages/produse.json`
  - Zece grupe, de la cadă la piscină. Fiecare pagină arată modele, dimensiuni și prețuri, acolo unde firma le-a publicat.
- `content/pages/promo.json`
  - Promoții Pacific publicate în 2016: cada SYM din Acrylic Stone și lista de căzi cu preț redus. Sunați pentru ofertele de azi.
  - Ultimele promoții publicate de firmă sunt din iunie 2016. Sunați pentru ofertele de azi.
  - **Preț promoțional publicat: 3.700 euro, redus de la 4.800 euro** (pagina Promo, 19 iunie 2016). Prima pagină a site-ului oficial, din 10 aprilie 2016, dă 3.400 euro.
  - Prețuri publicate la 19 iunie 2016, în lei.
  - Lista firmei are și o [minipiscină „Pacific”](/produse/minipiscine) de 7 persoane, cu diametrul de 206 cm; prețul se află la telefon. [Lista completă de promoții, pe site-ul oficial](https://pacificstore.ro/html/promo.html).
  - Firma trebuie să confirme care oferte mai sunt valabile.
- Showrooms: Contact lists Bucharest (Bulevardul Timișoara 104 A), Bacău, Iași, Cluj and Timișoara; „Despre noi” lists Bucharest (Hrisovului nr. 2A), Bacău, Iași with another phone, and Piatra Neamț. The page shows both without saying which page they come from.
