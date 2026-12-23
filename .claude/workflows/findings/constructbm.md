# constructbm

Source: https://www.construct-bm.ro/ (Romanian and English), read on 22 December 2026. No robots.txt.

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

## Choices

- Contact address: Str. Horia 49, Rădăuți; registered office: Putna 701.
- Both languages show the same equipment list.
- "Rabă" is translated as tipper lorry, "volă" as wheel loader.

## For the next site

- Two languages: `src/app/(ro)/layout.tsx`, `src/app/(en)/layout.tsx`, `src/app/global-not-found.tsx`, all through `src/components/Shell.tsx`.
  Each page file names its counterpart in `other`; the language switch and `hreflang` read it from there.
- A photo with a pale frame as part of the picture: `"trim": true` in the media file hides the frame with CSS, so the photo can stay a link.
- A logo of 307 px traced well with ImageMagick (one channel, 16 times larger, threshold 47%) and `potrace`.
- A Romanian phone button ("Sunați la ...") is wider than the English one: measure the bar in both languages. `menu-test.mjs` passes when the button is inside the screen but past the margin.
- Set `PHOTOS=off` once when photos are cropped by a box: the grey box and the alternative text should stay readable.
- `site-menu.css` pads the phone list by a fixed 1.25rem. Use the page's own gutter there, so that the list lines up with the logo at every width.

## Questions for the company

- How many years of experience should the page give today?
- Which certificates may be shown?
- Where is the crushing plant?
- Are the machines bought through the EU project for hire?
