# arcomgealan

Redesign proposal for ARCOM GEALAN SA, Bucharest: PVC windows and doors from GEALAN profiles, made and fitted.
Source: https://arcom-gealan.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

The original has a top bar without groups and, on every page, a side list with the products in four groups.

| Original | Here |
| --- | --- |
| Despre noi (front page) | group "Despre noi": `/despre-noi` |
| Fabrica | group "Despre noi": `/fabrica` |
| Certificari | group "Despre noi": `/certificari` |
| SHOWROOM | `/showroom` |
| Portofoliu, with six photo pages | `/portofoliu`: the list, then the six sets as sections |
| CERERE DE OFERTA | `/cerere-de-oferta`, the red button; the form is linked, not copied |
| Informatii utile | `/informatii-utile`, the same questions in five groups |
| Contact | `/contact` |
| Side list, S 8000 IQ: 5, 6, 7 camere | `/produse/s-8000-iq` with a section each |
| Side list, S 8000 IQ plus | `/produse/s-8000-iq-plus` |
| Side list, S 3000: etansare, design, INLINE | `/produse/s-3000` with a section each |
| Side list, Alte produse: Accesorii, Glafuri, Usi de intrare | `/produse/accesorii` (nets, shutters and roller shutters are sections), `/produse/glafuri`, `/produse/usi-de-intrare` |
| Side list, GEALAN in culori | `/produse/culori` |

New: `/produse`, an overview of the side list.

## To be supplied by the firm

- certificates in force: the published ones run to 2008, 2011 and 2014, and some belong to the profile maker
- opening hours: known only from an undated photo of a sign, shown with a request to phone first; none for the factory
- prices, length of the guarantee, lead times, measuring, payment, delivery area
- registration number and tax number
- names and years of the buildings in five of the six photo sets
- whether the square metres of the reference works mean joinery or floor area
- which e-mail address customers should use for the showroom
- which profile systems are made today
- sizes, colours and photos of window sills

## Choices

- Fitting is stated because the firm's own certificate 4818 C names manufacture and fitting, and the last answer on its information page speaks of professional fitting.
- "Partener autorizat GEALAN" comes from the header picture of the original pages.
- "Universitatea Politehnica" is the only named photo set: the folder of those photos carries that name.
- Captions in the factory describe what is visible; the original has none.
- S 3000 is called "S 3000 IQ" in the page titles and "S 3000" in the menu and text. The menu's name is used.
- The door page speaks of six wood imitations, the information page names seven. Both are mentioned on `/produse/culori`.
- The colour values come from the firm's own colour chart and are marked as approximate.
- No photo is wider than 600 px, so nothing is shown full width. The first screen uses an upright photo of an arched window on a "sill" with both addresses.
- All photos are linked. The "G" of the logo is redrawn as SVG in `src/components/Logo.tsx`; the small words inside it are left out and the name stands beside it.

## For the next site

- An interactive colour page can be rebuilt as radio buttons over an SVG window (`src/components/ColourPicker.tsx`).
- Small product pictures with a white rim: `clip-path: inset(3.5%)` cuts the rim, `mix-blend-mode: multiply` lets them sit on a tinted ground.
- `src/blocks/WindowTypes.tsx` draws window types from a short code ("rfl") with the letters of the firm's order form.
- A bar with six items, a phone number and a button fits in 76rem only with `padding-inline: .45rem` on the items; the number is hidden between 1280 and 1380 px.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/globals/contact.json`
  - Luni–vineri 9:30–18:30, sâmbătă 9:30–13:00, după fotografia unei plăci de la intrare, fără dată. Sunați înainte de vizită.
- `content/pages/cerere-de-oferta.json`
  - Completați formularul de pe site-ul firmei sau trimiteți aceleași date prin e-mail. Puteți și să sunați.
  - Site-ul oficial nu spune în cât timp vine oferta, dacă măsurătorile sunt gratuite și cum se plătește. Întrebați la telefon.
  - Sursa: [pagina „Cerere de ofertă”](https://arcom-gealan.ro/cerere_de_oferta.php), citită la 23 decembrie 2026.
- `content/pages/certificari.json`
  - Certificatele publicate de Arcom Gealan și de furnizorul de profile Gealan România, cu titularul și perioada de valabilitate a fiecăruia.
  - Certificatele publicate pe site-ul firmei, cu titularul și data până la care au fost valabile. Pentru certificatele în vigoare, întrebați firma.
  - Termenele de pe certificatele publicate au trecut. Firma trebuie să trimită certificatele actuale.
  - Sursa: [pagina „Certificări”](https://arcom-gealan.ro/certificari.html), citită la 23 decembrie 2026. Certificatul IQNet RO-0211 apare acolo de două ori.
- `content/pages/contact.json`
  - Pagina de contact dă showroom@arcom-gealan.ro pentru showroom, iar paginile de produs dau office@arcom-gealan.ro lângă aceeași adresă. Firma trebuie să spună care este cel bun.
  - Sursa: [pagina „Contact”](https://arcom-gealan.ro/contact.html), citită la 23 decembrie 2026.
- `content/pages/despre-noi.json`
  - Numărul de înregistrare, codul fiscal și zona în care firma livrează și montează nu apar pe site-ul oficial.
  - Sursa: [pagina „Despre noi”](https://arcom-gealan.ro/index.html), citită la 23 decembrie 2026. Mențiunea „partener autorizat GEALAN” apare în antetul site-ului oficial.
- `content/pages/fabrica.json`
  - Tâmplăria se lucrează în Bd. Preciziei nr. 30, Sector 6, București. Pagina oficială arată fabrica numai în fotografii.
  - Titlurile fotografiilor sunt scrise pentru această propunere, după ce se vede în ele. Firma le poate corecta.
  - Site-ul oficial nu dă un program al fabricii. Sunați înainte de vizită.
  - Sursa: [pagina „Fabrica”](https://arcom-gealan.ro/fabrica_tamplarie_pvc.html), citită la 23 decembrie 2026.
- `content/pages/home.json`
  - Firma publică o listă de 19 lucrări. Acestea sunt cele mai mari opt.
  - Suprafețele sunt cele din lista firmei, citită la 23 decembrie 2026. Lista nu spune dacă înseamnă tâmplărie montată sau suprafața clădirii și nu dă anii lucrărilor.
  - Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum.
  - Cele douăsprezece culori din paletarul publicat de firmă, încercate pe o fereastră desenată. Pe ecran sunt aproximative; întrebați de mostre în showroom.
  - **Program:** Luni–vineri 9:30–18:30, sâmbătă 9:30–13:00, după fotografia unei plăci de la intrare, fără dată. Sunați înainte de vizită.
- `content/pages/informatii-utile.json`
  - Întrebări despre condens, întreținere, profile și geamuri, cu răspunsurile publicate de firmă.
  - Răspunsurile sunt ale firmei, care produce tâmplărie din PVC.
  - Sursa: [pagina „Informații utile”](https://arcom-gealan.ro/informatii_utile.html), citită la 23 decembrie 2026. Răspunsurile sunt scurtate.
- `content/pages/portofoliu.json`
  - Lista celor 19 lucrări de referință publicate de Arcom Gealan, cu locul și suprafața fiecăreia, și fotografii cu șase clădiri.
  - Suprafețele sunt cele din lista firmei. Lista nu spune dacă înseamnă tâmplărie montată sau suprafața clădirii și nu dă anii lucrărilor. Gruparea pe categorii este a acestei propuneri.
  - Șase seturi de fotografii, publicate de firmă fără nume. Numai unul poate fi legat de listă: cel cu Universitatea Politehnica, după numele dosarului în care sunt puse fotografiile.
  - Firma trebuie să spună ce lucrări arată celelalte cinci seturi și în ce ani au fost făcute.
  - Sursa: [pagina „Portofoliu”](https://arcom-gealan.ro/referinte.html), citită la 23 decembrie 2026.
- `content/pages/produse-accesorii.json`
  - Sursa: [pagina „Accesorii”](https://arcom-gealan.ro/accsorii_gealan.html) și paginile legate de ea, citite la 23 decembrie 2026. Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum.
- `content/pages/produse-culori.json`
  - Cele douăsprezece culori publicate de Arcom Gealan pentru tâmplăria PVC GEALAN, încercate pe o fereastră desenată, și imitațiile de lemn.
  - Sursa: [pagina „Tâmplărie PVC GEALAN în culori”](https://arcom-gealan.ro/termopane_gealan_in_culori.html), citită la 23 decembrie 2026.
- `content/pages/produse-glafuri.json`
  - Site-ul oficial nu publică lățimi, culori sau fotografii cu glafuri. Întrebați în showroom.
  - Sursa: [pagina „Glafuri”](https://arcom-gealan.ro/glafuri_gealan.html), citită la 23 decembrie 2026.
- `content/pages/produse-s-3000.json`
  - Sursa: [pagina S 3000](https://arcom-gealan.ro/termopane_gealan_s_3000.html) și cele trei pagini legate de ea, citite la 23 decembrie 2026. Titlurile lor scriu „S 3000 IQ”, iar meniul și textul, „S 3000”. Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum.
- `content/pages/produse-s-8000-iq-plus.json`
  - Sistemul cel mai adânc din gama publicată: 6 camere și 83 mm adâncime de construcție.
  - Sursa: [pagina S 8000 IQ plus](https://arcom-gealan.ro/termopane_gealan_s_8000_plus.html), citită la 23 decembrie 2026. Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum.
- `content/pages/produse-s-8000-iq.json`
  - Sursa: [pagina S 8000 IQ](https://arcom-gealan.ro/termopane_gealan_s_8000_iq.html) și paginile pentru 5, 6 și 7 camere, citite la 23 decembrie 2026. Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum.
- `content/pages/produse-usi-de-intrare.json`
  - Sursa: [pagina „Uși de intrare”](https://arcom-gealan.ro/usi_de_intrare_gealan.html), citită la 23 decembrie 2026. Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum.
- `content/pages/produse.json`
  - Site-ul oficial nu publică prețuri, termene de execuție sau durata garanției. Le aflați prin cererea de ofertă.
  - Gama este cea publicată pe site-ul firmei, fără dată. Întrebați la telefon ce sisteme se lucrează acum. Sursa: [site-ul oficial](https://arcom-gealan.ro/), citit la 23 decembrie 2026.
- `content/pages/showroom.json`
  - Programul de mai sus vine dintr-o fotografie fără dată. Firma trebuie să confirme orele de azi și zilele de sărbătoare.
  - Sursa: [pagina „Showroom”](https://arcom-gealan.ro/showroom_termopane_gealan.html), citită la 23 decembrie 2026.

## Questions for the company

- Which certificates are in force?
