# compactgrup

Redesign of COMPACT GRUP SRL, Brăila: windows and doors from laminated timber, factory at Lacu Sărat.
Source: https://compactgrup.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

The original bar is flat, with five items; the gallery is linked from the front page and the footer.

| Original | Here |
| --- | --- |
| Home | `/` |
| Uși | `/usi`, with the sections `#exterior` and `#interior` |
| Ferestre | `/ferestre` |
| Galerie foto (footer, front page) | `/galerie`, now in the menu, sorted by what the photos show |
| Download | `/download`: the logo |
| Contact | `/contact`, with `#oferta` |
| Front page: Despre noi, Certificare, project notes | `/despre-noi`; the two documents of 2015 are linked |

## Questions for the firm

- Opening hours of the showroom and the factory?
- Street number of the showroom, street of the factory?
- Prices, colour chart, product catalogue?
- Which certificate is in force, with which dates (ISO 9001, SRAC certificate 6297)?
- Are the warranty (5, 5 and 3 years) and the technical data right?
- Does the firm measure, deliver and fit, where and how fast?
- Place and year of the works in the gallery?
- Outcome of the project with code RUE 1207?

## Choices

- Sections such as "68*81" are written in millimetres here, and the front page and both product pages say so.
- The heat-transfer value is quoted exactly as published.
- The firm's comparison with other materials is left out; "ecological" is attributed to the firm.
- The postcode and registration numbers come from the firm's document of November 2015. The person named there is left out.
- Three gallery photos are left out: a wardrobe, one with a person in view, one partly blurred.
- The note under the drawing says that the number of glued layers is only indicative.
- All photos are linked. They are 480 px wide, so none is shown wider than about 400 px. The logo is traced into `src/components/Logo.tsx`.

## For the next site

- Two photos of one door, closed and open, from the same spot: `src/components/Door.tsx` cuts the closed one into its leaves with `clip-path` and turns them on their hinges over the open one. Only the two linked photos are needed. Look for such pairs in galleries.
- Cross-sections drawn in SVGs with the same `viewBox` in equal columns are automatically at one scale (`src/blocks/Profiles.tsx`).
- `src/blocks/Facts.tsx` takes a photo beside the rows, which is tighter than a text-and-photo block followed by a table.
- `site-menu.css` puts a 3 px line under each menu item, which lifts the labels 2 px above a phone number or button beside them. A transparent `border-top` of the same width puts them back on one line.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources stand here only (official pages read on 23 December 2026).

- `content/globals/contact.json` and `content/pages/contact.json`
  - Care sunt numărul străzii și programul? Sunați înainte de a veni, pentru indicații și program.
  - Aceleași telefoane și aceeași adresă de e-mail sunt publicate pentru showroom, fabrică și sediu.
  - Ofertele se cer la telefon sau prin e-mail. Lista din pagină este o sugestie, făcută după opțiunile din paginile de produse. E-mailul se deschide cu punctele deja scrise.
  - Adresele și telefoanele: [pagina de contact a firmei](https://compactgrup.ro/contact.htm). Codul poștal și datele de înregistrare: [un document al firmei din noiembrie 2015](https://compactgrup.ro/cerere-oferta.html).
- `content/pages/despre-noi.json`
  - Cum face Compact Grup profilele din lemn stratificat, garanția publicată, certificarea ISO 9001 și proiectele cu finanțare europeană.
  - „În condițiile unei exploatări normale”, după [site-ul firmei](https://compactgrup.ro/). Cereți termenii actuali înainte de comandă.
  - Site-ul firmei anunță certificarea sistemului de management al calității după ISO 9001:2000 și arată marcajele SRAC (certificat nr. 6297) și IQNet. Care este certificatul actual?
  - **Dezvoltare unitate de producție tâmplărie din lemn multistrat**, cod RUE 1207. Finanțare prin schema de ajutor de minimis din HG 274/2013. [Cererea de ofertă](https://compactgrup.ro/cerere-oferta.html) și [caietul de sarcini](https://compactgrup.ro/caiet-sarcini.html), noiembrie 2015. Care a fost rezultatul?
- `content/pages/download.json`
  - Aici firma își pune la dispoziție materialele de informare.
- `content/pages/ferestre.json` și `content/pages/usi.json`
  - Datele tehnice sunt preluate de pe paginile [Ferestre lemn stratificat](https://compactgrup.ro/ferestre-lemn-stratificat.htm) și [Uși lemn stratificat](https://compactgrup.ro/usi-lemn-stratificat.htm). Secțiunile sunt notate în milimetri. Cereți confirmarea lor în ofertă.
  - Dotări standard, așa cum le publică firma. Pragul de aluminiu este ales pentru rezistență în timp și la trafic intens. Garnitura este descrisă ca rezistentă la uzură și îmbătrânire.
  - Care este paletarul și care sunt prețurile? Întrebați la telefon sau la showroom.
- `content/pages/home.json`
  - Desen schematic, la aceeași scară. Secțiunile sunt cele publicate de firmă, notate în milimetri. Numărul de straturi și fibra lemnului sunt orientative.
  - Care este programul? Sunați înainte de a veni la showroom sau la fabrică.

## Questions for the company

- What is the thermal coefficient of the triple glazing?
