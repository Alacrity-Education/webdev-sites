# arcomgealan

Redesign of ARCOM GEALAN SA, Bucharest: PVC windows and doors from GEALAN profiles, made and fitted.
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

## Questions for the firm

- Which certificates are in force, for the firm and for the profile maker?
- Opening hours of the showroom and the factory? The showroom hours shown come from a photo of a sign, with a request to phone first.
- Prices, length of the guarantee, lead times, measuring, payment, delivery area?
- Registration number and tax number?
- Names and years of the buildings in five of the six photo sets?
- Do the square metres of the reference works mean joinery or floor area?
- Which e-mail address should customers use for the showroom?
- Which profile systems are made today?
- Sizes, colours and photos of window sills?
- Are there six or seven wood imitations? Both figures are mentioned on `/produse/culori`.

## Choices

- Fitting is stated because the firm's own certificate 4818 C names manufacture and fitting, and the last answer on its information page speaks of professional fitting.
- "Partener autorizat GEALAN" comes from the header picture of the original pages.
- "Universitatea Politehnica" is the only named photo set: the folder of those photos carries that name.
- Captions in the factory describe what is visible.
- The name "S 3000", from the menu, is used.
- The colour values come from the firm's own colour chart and are marked as approximate.
- Nothing is shown full width. The first screen uses an upright photo of an arched window on a "sill" with both addresses.
- All photos are linked. The "G" of the logo is redrawn as SVG in `src/components/Logo.tsx`; the small words inside it are left out and the name stands beside it.

## For the next site

- An interactive colour page can be rebuilt as radio buttons over an SVG window (`src/components/ColourPicker.tsx`).
- Small product pictures with a white rim: `clip-path: inset(3.5%)` cuts the rim, `mix-blend-mode: multiply` lets them sit on a tinted ground.
- `src/blocks/WindowTypes.tsx` draws window types from a short code ("rfl") with the letters of the firm's order form.
- A bar with six items, a phone number and a button fits in 76rem only with `padding-inline: .45rem` on the items; the number is hidden between 1280 and 1380 px.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources stand here only (official pages read on 23 December 2026).

- `content/globals/contact.json`
  - Luni–vineri 9:30–18:30, sâmbătă 9:30–13:00, după fotografia unei plăci de la intrare. Sunați înainte de vizită.
- `content/pages/cerere-de-oferta.json`
  - Completați formularul de pe site-ul firmei sau trimiteți aceleași date prin e-mail. Puteți și să sunați.
  - În cât timp vine oferta, sunt măsurătorile gratuite și cum se plătește?
  - Sursa: [pagina „Cerere de ofertă”](https://arcom-gealan.ro/cerere_de_oferta.php).
- `content/pages/certificari.json`
  - Certificatele publicate de Arcom Gealan și de furnizorul de profile Gealan România, cu titularul și perioada de valabilitate a fiecăruia.
  - Care sunt certificatele în vigoare?
  - Sursa: [pagina „Certificări”](https://arcom-gealan.ro/certificari.html).
- `content/pages/contact.json`
  - Ce adresă de e-mail se folosește pentru showroom: showroom@arcom-gealan.ro sau office@arcom-gealan.ro?
  - Sursa: [pagina „Contact”](https://arcom-gealan.ro/contact.html).
- `content/pages/despre-noi.json`
  - Care sunt numărul de înregistrare, codul fiscal și zona în care firma livrează și montează?
  - Sursa: [pagina „Despre noi”](https://arcom-gealan.ro/index.html). Mențiunea „partener autorizat GEALAN” apare în antetul site-ului oficial.
- `content/pages/fabrica.json`
  - Tâmplăria se lucrează în Bd. Preciziei nr. 30, Sector 6, București.
  - Titlurile fotografiilor sunt scrise pentru acest site, după ce se vede în ele. Firma le poate corecta.
  - Care este programul fabricii?
  - Sursa: [pagina „Fabrica”](https://arcom-gealan.ro/fabrica_tamplarie_pvc.html).
- `content/pages/home.json`
  - Firma publică o listă de 19 lucrări. Acestea sunt cele mai mari opt.
  - Suprafețele sunt cele din lista firmei. Înseamnă tâmplărie montată sau suprafața clădirii? În ce ani au fost făcute lucrările?
  - Ce sisteme se lucrează acum?
  - Cele douăsprezece culori din paletarul publicat de firmă, încercate pe o fereastră desenată. Pe ecran sunt aproximative; întrebați de mostre în showroom.
- `content/pages/informatii-utile.json`
  - Întrebări despre condens, întreținere, profile și geamuri, cu răspunsurile publicate de firmă.
  - Răspunsurile sunt ale firmei, care produce tâmplărie din PVC, și sunt scurtate.
  - Sursa: [pagina „Informații utile”](https://arcom-gealan.ro/informatii_utile.html).
- `content/pages/portofoliu.json`
  - Lista celor 19 lucrări de referință publicate de Arcom Gealan, cu locul și suprafața fiecăreia, și fotografii cu șase clădiri.
  - Gruparea pe categorii este a acestui site.
  - Un set de fotografii este legat de listă: cel cu Universitatea Politehnica, după numele dosarului. Ce lucrări arată celelalte cinci seturi și în ce ani au fost făcute?
  - Sursa: [pagina „Portofoliu”](https://arcom-gealan.ro/referinte.html).
- `content/pages/produse-accesorii.json`
  - Sursa: [pagina „Accesorii”](https://arcom-gealan.ro/accsorii_gealan.html) și paginile legate de ea.
- `content/pages/produse-culori.json`
  - Cele douăsprezece culori publicate de Arcom Gealan pentru tâmplăria PVC GEALAN, încercate pe o fereastră desenată, și imitațiile de lemn.
  - Sursa: [pagina „Tâmplărie PVC GEALAN în culori”](https://arcom-gealan.ro/termopane_gealan_in_culori.html).
- `content/pages/produse-glafuri.json`
  - Ce lățimi și culori au glafurile?
  - Sursa: [pagina „Glafuri”](https://arcom-gealan.ro/glafuri_gealan.html).
- `content/pages/produse-s-3000.json`
  - Sursa: [pagina S 3000](https://arcom-gealan.ro/termopane_gealan_s_3000.html) și cele trei pagini legate de ea.
- `content/pages/produse-s-8000-iq-plus.json`
  - Sistemul cel mai adânc din gama publicată: 6 camere și 83 mm adâncime de construcție.
  - Sursa: [pagina S 8000 IQ plus](https://arcom-gealan.ro/termopane_gealan_s_8000_plus.html).
- `content/pages/produse-s-8000-iq.json`
  - Sursa: [pagina S 8000 IQ](https://arcom-gealan.ro/termopane_gealan_s_8000_iq.html) și paginile pentru 5, 6 și 7 camere.
- `content/pages/produse-usi-de-intrare.json`
  - Sursa: [pagina „Uși de intrare”](https://arcom-gealan.ro/usi_de_intrare_gealan.html).
- `content/pages/produse.json`
  - Care sunt prețurile, termenele de execuție și durata garanției?
  - Sursa: [site-ul oficial](https://arcom-gealan.ro/).
- `content/pages/showroom.json`
  - Care sunt orele de azi ale showroomului și programul de sărbători?
  - Sursa: [pagina „Showroom”](https://arcom-gealan.ro/showroom_termopane_gealan.html).

## Questions for the company

- Which certificates are in force?
