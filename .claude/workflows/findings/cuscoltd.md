# cuscoltd

Source: https://cusco-ltd.com/ (Romanian and English), read on 23 December 2026.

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
| Proiectare; Elemente de caroserie si ambarcatiuni nautice | links to the official pages, under dies | same |
| Merger notice of 2016 (PDF) | not brought over: not in the menu | same |

## Questions for the company

- Opening hours (`/contact`)?
- Which certificate is in force, and until when (`/certificari`)?
- Laser table: which power applies, and what do the figures in brackets mean? It is transcribed from the picture on the laser page, and the page asks to confirm by phone.
- Are orders for die design and resin parts still taken?

## Choices

- ISO: the site follows the certificate (ISO 9001:2015 and ISO 14001:2015), with its dates.
- Main phone 0741 077 500 is on every page. The three department numbers stand only on the metal structures page and the English home page, so they are on Contact only.
- The map link follows the company's own map link and OpenStreetMap.
- Small catalogue-style pictures on the product pages and the picture of the laser machine are not used.
- English labels: "Painting" and "Machining".

## For the next site

- All photos are 640 x 480. A first screen with a colour plate and the photo beside it keeps them sharp; a full-width photo would not.
- `Gallery.tsx` picks double-width photos so that any number fills a grid of three columns.
- Map labels as HTML over an SVG file stay readable on phones; `Contact` places them in percent.
- With a language switch and a phone number in the bar, the English header needed a smaller logo between 1024 and 1160 px.
- Lists in the side column can differ from page to page: compare them on every page.
- Text helper `joined` in `Md.tsx` keeps "ISO 9001" and numbers with their unit on one line; table cells need it too.

## Source notes moved off the pages

Pages speak to visitors, so these notes on sources, dates and open points stand here only (official pages read on 23 December 2026).

- `content/pages/certificari.json`, `en-certifications.json`, `en.json`, `home.json`
  - Paginile dau certificatul CertRom ISO 9001:2015 (calitate) și ISO 14001:2015 (mediu), cu datele lui, și cer să se întrebe de certificatul în vigoare.
