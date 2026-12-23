# cuscoltd

Source: https://cusco-ltd.com/ (Romanian and English), read on 23 December 2026. No `robots.txt`, no terms page, a plain
copyright line. File dates: products, services, gallery and contact 2017, certificates November 2019, home page March 2024.

## Original menu and where each item went

A bar of six items on top and two lists in the side column. Here the two lists are the dropdowns "Produse" and "Servicii".

| Original | Romanian page | English page |
| --- | --- | --- |
| Home | `/` | `/en` |
| Produse / Products | `/produse` ("Toate produsele") | `/en/products` |
| Sisteme evacuare gaze | `/produse#evacuare` | `/en/products#exhaust` |
| Constructii metalice | `/produse#constructii` | `/en/products#structures` |
| Matrite, stante, dispozitive si scule | `/produse#matrite` | `/en/products#dies` |
| Servicii / Services | `/servicii` ("Toate serviciile") | `/en/services` |
| Vopsitorie ("Dyeing") | `/servicii#vopsitorie` | `/en/services#painting` |
| Sablare | `/servicii#sablare` | `/en/services#sandblasting` |
| Prelucrare prin aschiere ("Cutting") | `/servicii#aschiere` | `/en/services#machining` |
| Debitare laser | `/servicii#laser` | `/en/services#laser` |
| Presaj | `/servicii#presaj` | `/en/services#pressing` |
| Certificari | `/certificari` | `/en/certifications` |
| Galerie | `/galerie` | `/en/gallery` |
| Contact | `/contact` | `/en/contact` |
| Announcement on the home page (EU project) | `/certificari#proiect`, linked from the home page and the footer | `/en/certifications#project` |
| Proiectare; Elemente de caroserie si ambarcatiuni nautice | links to the official pages, under dies; only the certificates page still lists them | same |
| Merger notice of 2016 (PDF) | not brought over: old corporate notice, not in the menu | same |

## Open placeholders

- Opening hours (`/contact`).
- The certificate in force and its expiry date (`/certificari`). The newest published one was valid until 29.08.2021.

## Choices to confirm with the company

- The home page text names ISO 9001:2008; the newest certificate says ISO 9001:2015 and ISO 14001:2015. Used the certificate, with its dates.
- Main phone 0741 077 500 is on every page. The three department numbers stand only on the metal structures page and the English home page, so they are on Contact only.
- Laser table: transcribed from the picture on the laser page. It has no date and gives two powers; the page asks to confirm by phone. The figures in brackets are not explained there. The two photos on that page show a band saw and a guillotine shear.
- The street has no number in the published address. The building is named on OpenStreetMap and matches the company's own map link.
- Small catalogue-style pictures on the product pages and the picture of the laser machine are not used.
- English labels translated again: "Painting" and "Machining".
- Logo redrawn as SVG. The bar shows it without the line under the name, which would be too small to read.

## For the next site

- All photos are 640 x 480. A first screen with a colour plate and the photo beside it keeps them sharp; a full-width photo would not.
- `Gallery.tsx` picks double-width photos so that any number fills a grid of three columns.
- Map labels as HTML over an SVG file stay readable on phones; `Contact` places them in percent.
- With a language switch and a phone number in the bar, the English header needed a smaller logo between 1024 and 1160 px.
- Lists in the side column can differ from page to page: compare them on every page, older ones can name pages that the menu dropped.
- Text helper `joined` in `Md.tsx` keeps "ISO 9001" and numbers with their unit on one line; table cells need it too.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/pages/certificari.json`
  - Ultimul certificat publicat acoperă standardele ISO 9001:2015 (calitate) și ISO 14001:2015 (mediu). A fost valabil până la 29 august 2021.
- `content/pages/en-certifications.json`
  - The latest published certificate covers ISO 9001:2015 (quality) and ISO 14001:2015 (environment). It was valid until 29 August 2021.
- `content/pages/en.json`
  - Our quality management system was certified by CertRom. The latest published certificate, ISO 9001:2015 and ISO 14001:2015, was valid until 29 August 2021; please ask us for the current one.
- `content/pages/home.json`
  - Sistemul de management al calității a fost certificat de CertRom. Ultimul certificat publicat, ISO 9001:2015 și ISO 14001:2015, a fost valabil până la 29 august 2021; cereți-ne certificatul în vigoare.

## Questions for the company

- Which certificate is in force, and until when? Are orders for die design and resin parts still taken?
