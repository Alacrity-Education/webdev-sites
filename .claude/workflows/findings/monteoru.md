# monteoru: Monteoru Resort & Spa, Sărata Monteoru (Buzău)

Source: https://monteoruspa.ro/ (read on 22 December 2026). Romanian only.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| MONTEORU resort & spa: Introducere, Istoric, Despre noi, Obiective turistice | Stațiunea: `/introducere`, `/istoric`, `/despre-noi`, `/obiective-turistice` |
| Hotel MONTANA: Servicii oferite, Imagini, Tarife | `/hotel-montana` with `#camere`, `#tarife`, `#servicii`, `#imagini` |
| Hotel MONTEORU: Servicii oferite, Imagini, Tarife | `/hotel-monteoru`, same sections |
| AquA relax & spa: Indicații, Tratamente, Tarife, Dotări, Echipa medicală, Imagini | `/aqua` (hours, `#imagini`), `/aqua/indicatii`, `/aqua/tratamente`, `/aqua/tarife`, `/aqua/dotari`, `/aqua/echipa-medicala` |
| Strand PARADIS: Imagini, Tarife | `/strand-paradis` with `#tarife`, `#imagini` |
| Oferte Speciale: Monte Mare, CNPAS, Oferte Speciale, Oferte de Sezon | `/oferte-speciale` with `#monte-mare`, `#recuperare`, `#cnpas` and a seasonal note |
| Contact: Cum ne găsiți, Întrebări | `/contact`, `/contact/cum-ne-gasiti`, `/contact/intrebari` |
| Contact: Impresii | Link in the Contact menu to the form on the official site |
| Contact: Carte de oaspeți | Not brought over: the page has only its title |
| Rezervări online (box on the contact and rates pages) | `/rezervari` links to the form on the official site |
| Anunțuri pentru acționari | `/actionari`, linked in the footer; documents open on the official site |
| Politica de confidențialitate (PDF), Plan risipă alimentară (PDF) | Footer links |

Added: `/rezervari`, which gathers the phones, the cancellation rule and what to ask. Booking stays as it is today: phone, e-mail and the official form.

## Choices where official pages differ

- Address: Aleea Ștrandului nr. 3 (documents of 2026 and the Recuperare 10 poster) is used for Hotel Monteoru everywhere; its own page still says 292, explained on `/contact`. Montana (292 bis) and AquA (293) keep the numbers of their pages.
- Tax code RO 1174552, as in the food waste plan (PDF made on 31 March 2026).
- Recuperare 10, 800 lei: the poster file dates from 5 June 2024 (`Last-Modified`). The price is only on `/oferte-speciale`, with that year. The poster prints 0741 205 040 for bookings, the AquA page 0238 755 306: both are shown, to be confirmed by the resort.
- Monte Mare prices are those of the 2026 poster.
- Hotel Monteoru: rate periods III and IV overlap (15–24 September). Shown as published, with a note.
- Peripheral neurological conditions are in both the indications and the contraindications. Both are shown, with advice to ask the doctor.
- Wi-Fi in rooms: pages differ, so the text sends guests to the reception.

## Open placeholders

Rates and packages for 2027; check-in and check-out times; what "12.00 a.m." means in the cancellation rule; pool ticket price,
season and hours; prices for Camping Adventura and Bungalow Paradis; restaurant hours; Sunday and holiday hours of the
treatment centre; the doctor's name; a confirmed list of contraindications; bus times from Buzău.

## For the next site

- Content is plain JSON in `content/`. `footer.json` holds phones and addresses once; the contact blocks and page headers read it.
- `table` block: price tables that become labelled blocks on phones from three columns up.
- The rates came from a separate `tarife-data.js`, not from the HTML: look at a page's scripts before calling a price missing.
- Offers were posters: retyped as text, with their dates.
- Brackets in photo addresses are written `%5B` and `%5D`.
- The map is drawn from OpenStreetMap data (`public/harta.svg`), with labels in HTML.
- The motif is the glass mosaic on the edge of the salt pools (`public/mozaic.svg`); the logo was traced from the 144 px original.
- A booking form can sit in the side column of only a few pages: search the saved pages for `<form` before writing how to book.
- `Rich` in `src/components/site/ui.tsx` turns phone numbers in text into links, except after "Fax: ".
