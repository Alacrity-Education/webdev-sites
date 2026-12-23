# instal5f

Source: https://instal5f.ro/ (Romanian only, small; read in December 2026; its footer is dated 2014, the pages have no date).

## Menu

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi (dropdown) | "Despre noi": `/despre-noi`, with sections for company data, partners and clients, projects and references |
| Despre noi > Parteneri, Clienti | `/despre-noi#parteneri-clienti`, a placeholder: the company publishes no list |
| Servicii | `/servicii`, sections `#instalatii`, `#dirigentie`, `#consultanta`, `#autorizatii` |
| Proiecte, Referințe | `/despre-noi#proiecte-referinte`, a placeholder: the company publishes no project list or references |
| Contact | `/contact`. Messages go by phone and e-mail; there is no form |
| "Clip de prezentare" (on every page) | link to the company's video on YouTube, on `/despre-noi` |

## Open placeholders

- Partners and clients (`/despre-noi`).
- Projects and references (`/despre-noi`).
- Number, grade and validity of the ANRE, IGSU and ISCIR authorisations (`/servicii`).
- To confirm: the address. The text says Str. Mircea cel Bătrân nr. 5, the map picture Str. Ioan Plavișin nr. 7A. `/contact` says so.
- To confirm: the contact for offers. The front page gives smq@ and 0728 326 682, the other pages office@ and 0722 645 128. `/contact` gives both.

## Choices

- Fire and electrical distribution work is shown as design only, because the authorisations are listed that way.
- No founding year or years of experience: the site states none.
- The three reasons are the company's own words, and the page says so.
- The two photos in the slider that do not show its trade are left out.

## For the next site

- `public/images/` holds four crops of one collage on the company's site (`staged.jpg`, 960 px wide). They are 235 to 426 px wide, so they stay in cards; the first screen is a drawing (`src/components/PipeDrawing.tsx`).
- Logo in `src/components/Logo.tsx`: redrawn by hand over an 8 times enlargement of the mark in the map picture. For a mark of three letters that was quicker and cleaner than tracing.
- A drawing with a flat area that runs up behind the text needs `clip-path: inset(... -200vw 0)` once it stands under the text on phones: it still runs past the sides, but not up.
- Structure borrowed from `site/gialextronic` (reader, blocks, plain CSS). The menu fits from 1024 px.
- In an `inline-flex` button, label and arrow are two items: when the label wraps at 320 px the arrow moves away from it. Put both in one `<span>`.
- A drawing placed from the middle of the screen was cut at 1024 px although 1280 px was right. Give the range 1024 to 1279 px its own, smaller size.
