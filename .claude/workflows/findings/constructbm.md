# constructbm

Source: https://www.construct-bm.ro/ (Romanian and English), read on 22 December 2026. No robots.txt, no terms page;
the footer has a plain copyright line, 2023.

## Original menu and where each item went

A flat menu of five items in both languages, so this site has no dropdowns either. Same order and labels.

| Original | Here |
| --- | --- |
| Despre noi (also the front page) / About us | `/`, `/en` |
| Construcții / Building | `/constructii`, `/en/building` |
| Închirieri / Rentals | `/inchirieri`, `/en/rentals` |
| Portofoliu / Works | `/portofoliu`, `/en/works` |
| Contact | `/contact`, `/en/contact` |
| Politica cookie, Politica de confidențialitate | Links in the footer to the official pages |
| RO / EN | In the menu; leads to the same page in the other language |

The notice about the EU project is one line on the front page, with a link to the official one.

## Open placeholders

- Crushing plant: aggregate sizes, prices, opening hours, delivery, exact location (`/`, `/contact`).
- Rentals: rates, transport, hire with an operator (`/inchirieri`).
- Year and client of each work (`/portofoliu`).
- Opening hours (`/contact`).

## Choices to confirm with the company

- "Over 18 years of experience" has no date on the official site; the page says so.
- Contact address: Str. Horia 49, Rădăuți. The registered office, Putna 701, is only in the policy of 24.05.2018 and is shown with that source.
- The Romanian equipment list is longer than the English one. The Romanian one is used in both languages.
- "Rabă" is "tip lorry" on the English page, so "tipper lorry" here. "Volă" is translated as wheel loader.
- "Construzioni Edili", "Luciana" and "Folleli" are spelled as on the official site.
- "Bloc de locuințe unifamiliale" with 7 floors and 34 apartments is copied as it is.
- Certificates in force: none are shown; ask the company.
- Crushing plant: ask whether it stands at the registered office, Putna 701.
- The machines bought through the EU project are not listed for hire, because the official site does not say they are.

## For the next site

- Two languages: `src/app/(ro)/layout.tsx`, `src/app/(en)/layout.tsx`, `src/app/global-not-found.tsx`, all through `src/components/Shell.tsx`.
  Each page file names its counterpart in `other`; the language switch and `hreflang` read it from there.
- Some published photos have a pale frame as part of the picture. `"trim": true` in the media file hides it with CSS, so the photo can stay a link.
- A logo of 307 px traced well with ImageMagick (one channel, 16 times larger, threshold 47%) and `potrace`.
- A Romanian phone button ("Sunați la ...") is wider than the English one: measure the bar in both languages. `menu-test.mjs` passes when the button is inside the screen but past the margin.
- Set `PHOTOS=off` once when photos are cropped by a box: the grey box and the alternative text should stay readable.
- `site-menu.css` pads the phone list by a fixed 1.25rem. Use the page's own gutter there, so that the list lines up with the logo at every width.

## Source notes taken off the pages

The pages now speak only to visitors. The earlier wording, with the source and date of each fact:

- CONSTRUCT-BM are, după cum scrie pe site-ul său, peste 18 ani de experiență. Timp de 8 ani a executat lucrări în Italia, Franța și alte țări din Uniunea Europeană, sub emblema **Construzioni Edili di Buraciuc Marin**.
- CONSTRUCT-BM has, according to its own site, over 18 years of experience. For 8 of them it worked in Italy, France and other countries of the European Union, under the name **Construzioni Edili di Buraciuc Marin**.
- Datele provin de pe [pagina de contact a firmei](https://www.construct-bm.ro/contact.php), citită la 22 decembrie 2026.
- Denumirile sunt cele de pe site-ul firmei, care nu spune la ce lucrare a fost făcută fiecare fotografie.
- Lista de pe site-ul firmei nu are dată. Întrebați la telefon ce utilaj este liber în perioada dumneavoastră.
- Lista de pe site-ul firmei nu le menționează.
- Site-ul firmei nu le publică. Sunați înainte de a veni.
- Site-ul firmei nu le publică. Întrebați la telefon: [0746 78 38 92](tel:+40746783892).
- Text and photos come from [the company’s own site](https://www.construct-bm.ro/building.html), read on 22 December 2026. The site does not say at which work each photo was taken.
- Text and photos come from [the company’s own site](https://www.construct-bm.ro/en-index.html), read on 22 December 2026. The figure of 18 years appears there without a date.
- Text and photos come from [the company’s own site](https://www.construct-bm.ro/rentals.html), read on 22 December 2026.
- Text and photos come from [the company’s own site](https://www.construct-bm.ro/works.html), read on 22 December 2026. Luciana and Folleli are spelled as on the company’s site.
- Textele și fotografiile provin de pe [site-ul firmei](https://www.construct-bm.ro/), citit la 22 decembrie 2026. Cifra de 18 ani apare acolo fără dată.
- Textele și fotografiile provin de pe [site-ul firmei](https://www.construct-bm.ro/constructii.html), citit la 22 decembrie 2026. Site-ul nu spune la ce lucrare a fost făcută fiecare fotografie.
- Textele și fotografiile provin de pe [site-ul firmei](https://www.construct-bm.ro/inchirieri.html), citit la 22 decembrie 2026.
- Textele și fotografiile provin de pe [site-ul firmei](https://www.construct-bm.ro/portofoliu.html), citit la 22 decembrie 2026. Denumirile Luciana și Folleli sunt scrise ca pe site-ul firmei.
- The company’s site does not publish them. Please ask by phone: [+40 746 78 38 92](tel:+40746783892).
- The company’s site does not publish them. Please call before you come.
- The details come from [the company’s contact page](https://www.construct-bm.ro/en-contact.php), read on 22 December 2026.
- The list on the company’s site does not mention them.
- The list on the company’s site has no date. Please ask by phone what is free in the period you need. This is the full list from the Romanian page.
- The titles are those on the company’s site, which does not say at which work each photo was taken.
