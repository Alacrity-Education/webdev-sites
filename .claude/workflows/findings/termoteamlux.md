# termoteamlux

Source: https://termoteamlux.ro/ (Romanian only), read on 23 December 2026. `robots.txt` closes `/images/` and `/diplome/`
(the logo and the certificate pictures): do not fetch or link files there. The photos are in `/uploads/` and `/rca/slideshow1/`, which are open. No terms page and no copyright notice.

## Original menu and where each item went

Flat menu, six items, kept in the same order.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Produse | `/produse` |
| Servicii | `/servicii` |
| Portofoliu | `/portofoliu` |
| Certificari | `/certificari`, with a link to the official page for the certificates |
| Contact | `/contact` |

The three boxes above the original pages (products, services, works) are the lists and the works on the front page. The button in the bar is the phone number.

## Open placeholders

- Logo: the name is set as text. The favicon is a plain drawing of a hall frame.
- Descriptions, sizes and photos of products other than halls and street decorations (`/produse`).
- Types of cranes, area served, photos of repairs (`/servicii`).
- Year, area and tonnage of the works (`/portofoliu`).
- Number, issuer and validity of the certificates (`/certificari`).
- Opening hours (`/contact`).

## Choices to confirm with the company

- Street number: printed "nr. 5 3" as on the contact page. The map link opens the street, not the number, and says so.
- Colours: steel grey and red, taken from the facades in the portfolio (Mall Deva, Autogara Deva, the Hațeg buildings), because the logo was not read.
- "Roben, Hațeg" and "ROBEN SRL, Depozit Hațeg" are two entries in the portfolio and stay two entries here.
- SR EN 9001:2001 is quoted as the company's own undated statement.
- `rca/slideshow1/4.jpg` is a larger copy of `uploads/6.jpg.jpg` (compared by pixels), so it stands for the Hațeg depot.

## For the next site

- When all photos are small (640 px), a drawing on the first screen looks better than an enlarged photo. `src/components/hall.ts` draws a steel hall from its parts, in metres; the parts light up when chosen.
- Full-page screenshots showed grey boxes for photos that had loaded: call `img.decode()` on each before capturing.
- A photo with a distracting edge can be hidden with `object-fit: cover` and a focal point, without a copy in git.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/pages/certificari.json`
  - Certificările TermoTeam Lux SRL, Hunedoara: ce declară firma despre managementul calității și unde sunt publicate documentele.
  - Ce declară firma despre managementul calității și unde găsiți documentele publicate.
  - Pe prima pagină a site-ului oficial, firma scrie că satisfacerea cerințelor clienților este demonstrată „de implementarea sistemului de management al calității conform standardului SR EN 9001:2001”.
  - Textul nu are dată. Pentru un proiect sau o licitație, cereți firmei certificatul valabil azi.
  - Sursa: [prima pagină](https://termoteamlux.ro/index.php) și [pagina Certificări](https://termoteamlux.ro/index.php?act=certificari) de pe site-ul oficial, citite la 23 decembrie 2026.
- `content/pages/contact.json`
  - Str. Zambilelor, nr. 5 3, 331103 Hunedoara, județul Hunedoara / Numărul este scris așa cum apare pe site-ul oficial. Confirmați-l la telefon înainte de vizită. / [Strada Zambilelor pe hartă, fără număr](https://www.openstreetmap.org/way/24414918)
  - Sursa: [pagina Contact](https://termoteamlux.ro/index.php?act=contact) de pe site-ul oficial, citită la 23 decembrie 2026. Pagina nu are dată; sunați înainte de a veni la sediu.
- `content/pages/home.json`
  - O selecție din portofoliul publicat de firmă. Anul lucrărilor nu este trecut acolo.
  - Sursa: [prima pagină a site-ului oficial](https://termoteamlux.ro/index.php), fără dată, citită la 23 decembrie 2026.
- `content/pages/portofoliu.json`
  - Sursa: [pagina Portofoliu](https://termoteamlux.ro/index.php?act=portofoliu) de pe site-ul oficial, citită la 23 decembrie 2026. Pagina nu are dată; pentru situația de azi, sunați la [0724 003 470](tel:+40724003470).
- `content/pages/produse.json`
  - Sursa: [pagina Produse](https://termoteamlux.ro/index.php?act=produse) de pe site-ul oficial, citită la 23 decembrie 2026. Pagina nu are dată; pentru situația de azi, sunați la [0724 003 470](tel:+40724003470).
- `content/pages/servicii.json`
  - Sursa: [pagina Servicii](https://termoteamlux.ro/index.php?act=sevicii) de pe site-ul oficial, citită la 23 decembrie 2026. Pagina nu are dată; pentru situația de azi, sunați la [0724 003 470](tel:+40724003470).
