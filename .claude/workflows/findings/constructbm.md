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
