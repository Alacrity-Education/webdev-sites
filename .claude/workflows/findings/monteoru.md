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
| Contact: Carte de oaspeți | Not brought over |
| Rezervări online (box on the contact and rates pages) | `/rezervari` links to the form on the official site |
| Anunțuri pentru acționari | `/actionari`, linked in the footer; documents open on the official site |
| Politica de confidențialitate (PDF), Plan risipă alimentară (PDF) | Footer links |

Added: `/rezervari`, which gathers the phones, the cancellation rule and what to ask. Booking stays as it is today: phone, e-mail and the official form.

## Choices

- Address: Aleea Ștrandului nr. 3 (documents of 2026 and the Recuperare 10 poster) is used for Hotel Monteoru. Montana (292 bis) and AquA (293) keep the numbers of their pages.
- Tax code RO 1174552, from the food waste plan.
- Recuperare 10, 800 lei: the price is only on `/oferte-speciale`, with the year 2024. Two booking phones are shown, 0741 205 040 and 0238 755 306, to be confirmed by the resort.
- Monte Mare prices are those of the 2026 poster.
- Hotel Monteoru rates are shown as published.
- Wi-Fi in rooms: the text sends guests to the reception.

## Questions for the resort

- What are the rates and packages for 2027, and the check-in and check-out times?
- Until what hour can a booking be cancelled?
- What are the pool ticket price, season and hours, and the prices for Camping Adventura and Bungalow Paradis?
- What are the restaurant hours, and the Sunday and holiday hours of the treatment centre?
- Who is the doctor, and what is the confirmed list of indications and contraindications?
- What are the bus times from Buzău?
- What is the street number of Hotel Monteoru, and which phone takes bookings?
- Which are the dates of rate periods III and IV of Hotel Monteoru?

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
