# primdecor

Sursa: https://primdecor.ro/ (prima pagină și pagina de contact modificate la 27 martie 2026; fotografiile de produse din 2013). Citit la 23 decembrie 2026.
`robots.txt`: nu există, deci nicio restricție. Nu există pagină de termeni și nici notă de copyright.

## Meniul original și unde a ajuns fiecare element

Dalele cu imagini de pe prima pagină (navigarea principală) sunt și aici primul ecran, în aceeași ordine, și grupul „Produse” din meniu:

- Bucătărie → `/produse/bucatarie`: Plăci ceramice (stil clasic, rustic, modern), Vopsele Caparol
- Baie → `/produse/baie`
  - Plăci ceramice → `/produse/baie/placi-ceramice` (clasic 1 și 2, modern 1 și 2 au fost unite)
  - Lemn exotic → `/produse/baie#lemn-exotic`
  - Obiecte sanitare: Baterii 1 și 2, Panele de duș, Cabine duș, Căzi 1 și 2, Lavoare, Wc și bideuri, Wellness, Mobilier 1 și 2 → câte o pagină sub `/produse/baie/`
  - Vopsele speciale Caparol → `/produse/baie#vopsele-caparol`
- Living, Hol → `/produse/living-hol`: Plăci ceramice, Pardoseli parchet masiv, Placaje, Vopsele Caparol
- Scări → `/produse/scari`: Exterioare, Interioare
- Terase → `/produse/terase`: Ceramica, Lemn
- Exterioare → `/produse/exterioare`: Fațade, Garduri
- Portofoliu, pe ani → `/portofoliu`, cu ancorele `#lucrari-2004` … `#lucrari-2009`

Bara de sus: Servicii → `/servicii`; Contact → `/contact`; Despre noi → `/despre-noi`; Linkuri (mărcile promovate) → `/marci`. „Specialisti” nu are conținut publicat, deci nu a fost preluat. Formularul de contact rămâne cel de pe site-ul oficial, cu legătură.

## Decizii

- Kaufland apare în portofoliul original la 2004, 2005 și 2009, cu aceleași două fotografii: aici fotografiile stau la 2004, cu trimitere din 2005 și 2009. Pagina nu dă un număr total de lucrări.
- Legendele au o scriere unitară. Dimensiunile sunt cele publicate, fără unitate, fiindcă originalul nu o scrie.
- „Terre Toscane” din living are în legendă Tagina, dar în fotografie și în galeria de bucătărie apare Ragno. Folosit: Ragno.
- Parchetul din nuc american: grosimea publicată (145 mm) nu a fost preluată; celelalte au 14 mm.
- Fotografiile fără legendă au primit o descriere a ceea ce se vede.
- Două fotografii cu persoane în prim-plan nu au fost preluate (`htz017`, `te11`).
- Mărcile au legătură doar acolo unde site-ul producătorului s-a deschis la 23 decembrie 2026; restul sunt doar text. Rocas este doar text: adresa din lista originală duce acum la o altă firmă (TN Stones).
- `public/images/magazin.jpg` este un decupaj mărit din anunțul mutării. De înlocuit cu o fotografie actuală a magazinului.

## De completat de firmă

Prețuri și produse pe stoc; codul fiscal și numărul de la registrul comerțului; fotografii cu vopsele, tapete și decorațiuni Caparol; colecțiile care se mai pot comanda; programul de sărbători; o fotografie mare a magazinului; pagina de Facebook de confirmat (nu a fost deschisă).

## Pentru următorul site

- Fotografii de cel mult 600 px: un perete de dale (`Hero.tsx`, `.wall`) umple primul ecran fără să mărească vreo fotografie peste măsură și ține loc de meniu vizual.
- Când site-ul original navighează prin dale cu imagini, aceleași dale pot fi primul ecran al noului site.
- `Gallery.tsx` are trei forme: `tiles` (3:2), `square` (produse pe fond alb) și `row` (lucrări, fiecare fotografie cu forma ei).
- Panoul „Produse” așază grupurile explicit pe patru coloane (`globals.css`, `.sm-panel[data-long]:has(> .sm-group)`); grupul cel mai mare stă pe două coloane.
- Fotografiile descărcate pentru verificare pot fi puse în memoria uneltelor de test (`lib.mjs`, sha1 din adresă), ca site-ul firmei să nu fie întrebat de două ori.
