# bjbraila: Biblioteca Județeană „Panait Istrati” Brăila

Official site: https://www.bjbraila.ro. Language: Romanian only, as there.

## Original menu and where each item went

| Original | Here |
|---|---|
| Top bar: Formular împrumut, Logare | Catalog menu, links to the official pages |
| Top bar: search | "Caută o carte" button, link to the online catalogue |
| Catalogul Online | Catalog > Catalogul online (`/catalogul-online`) |
| Biblioteca Digitală a Brăilei | Catalog > `/biblioteca-digitala` |
| Obține PERMIS | `/obtine-permis` |
| Locații și servicii, 9 sections | `/locatii-si-servicii` and one page for each section |
| Evenimente și activități | `/evenimente`; newest events have a page, older ones are links |
| Resurse Online: Academia Programatorilor, guvernare deschisă | `/academia-programatorilor`, `/guvernare-deschisa` |
| Recenzii | Resurse online > `/recenzii` |
| Contact | `/contact` |
| Footer "Interes public": Anunțuri, Administrativ, Transparență, Activitate | sections of `/interes-public`; documents link to the official PDFs |
| Footer: Persoane de contact, Misiune, Istoric, Cărți editate, Lucrări despre Brăila | a page each, Interes public menu |
| Home: "Cercetare/Educație" (opens the list of reviews) | `/recenzii` |
| Home: "Activități în bibliotecă" (19 workshop posters from March 2024, with pupils in the photos) | link on `/evenimente`; the current workshops are in the weekly table there |
| Home: Ex Libris and Luceafărul archives | Resurse online > `/reviste` |
| Home: Servicii și tarife (a picture) | `/servicii-si-tarife`, typed as tables |

Changes: Interes public moved from the footer to the bar; catalogue items grouped under Catalog.

## Which source was used where official pages differ

- Main phone 0239 611 292 (contact page); 0239 626 128 is shown for Strada Belvedere.
- E-mail bjpi@bjbraila.ro (contact page).
- Section hours from the section pages, not from the 2023 regulation.
- Founding decree: 23 August 1881, as on the history page and the facsimile.
- Prices: the 2026 list.
- Panait Istrati quote on the front page: printed on the cover of every Ex Libris issue.
- Workshop hours: the weekly posters from 16 November to 19 December 2026.

## Open placeholders

Holiday hours 21 Dec 2026 to 6 Jan 2027 and summer hours; events after 19 Dec 2026; currency of the
late fee; period of the "most borrowed" percentages; review texts; Robotics Club age; photos of the
two branches; contact list confirmation; activity reports 2022, 2023, 2025; step-free access,
parking and Facebook address. In the pages they are `placeholder` blocks or `{{…}}` in text.

## What to edit

- Hours, address, phone of a building: `content/places/`. `special.periods` holds temporary hours.
- A section page: `content/sections/`. An event: `content/events/`. Menu and footer: `content/globals/`.
- Blocks and "open now": `src/bjbraila/`. `UNCONFIRMED` in `live.tsx` lists periods without announced hours, when "deschis acum" is not shown. Text marks: `[text](url)`, `**bold**`, `{{De completat: …}}`.

## Style

Libre Franklin; slate blue #23405a and yellow #f2c53d from the logo, flat areas only; the logo's
quill and portrait is the one motif (header, quote band, footer).

## For the next site

- On a timeline page the year can sit beside the *previous* text in the HTML. Check one or two dates
  against another page before copying the list.
- WordPress keeps smaller copies of a photo (`name-768x513.jpg`). Check they exist, then use them in
  `srcset`; no copy in git is needed. Edited photos (`-e1627…`) often have none: commit a smaller copy.
- A magazine PDF can hold the logo as vectors, much sharper than the one in the page header.
- Look at posters and magazine covers at full size: some carry pupils' names or faces. Two covers here
  are replaced by a plain tile with the issue number.
- Preview ports collide when many sites run: take a free port and check the page title before testing.
- In a screenshot script do not wait for `img.decode()` unless every picture is `eager`; lazy pictures
  below the fold never finish. Without waiting, they look blank in a full-page picture.
- The tools load linked photos from the official site each run. Block or cache those requests.
- The catalogue (toread.bjbraila.ro) and sgg.gov.ro answer 403 to automated requests: linked only.
