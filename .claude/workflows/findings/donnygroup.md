# donnygroup

Redesign prototype for Donny Group S.R.L., Brașov: disposable products (shoe covers, protective socks, aprons, sleeves) and dropper bottles. Source: https://www.donnygroup.ro/ (seven pages, Romanian).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Produse de unica folosinta | group "Produse de unică folosință", with "Toate produsele" `/produse` |
| - Botosei CPE (listed on the products page) | `/produse/botosei-cpe` |
| - Șosete protective (listed on the products page) | `/produse/sosete-protective` |
| Sticle cu picurator | `/sticle-cu-picurator` |
| Despre noi | `/despre-noi` |
| Contact (with a form) | `/contact`; the form is linked, not copied |
| Footer: ANPC | footer |
| Home page: "Șort PP+PE", "Cotiere de unică folosință" | `/produse#sort`, `/produse#cotiere`, name only, with a request to phone |

Order and labels of the bar are kept. The dropdown holds what the products page lists.

## Open placeholders

- Apron and sleeves: material, sizes, packing, price.
- Bottles: price for each size and minimum order.
- Hours when the phone is answered.

## Questions for the firm

- Which prices should be shown for shoe covers and socks?
- What is the weight of the sock material (g/m²)?
- Which delivery time and transport conditions apply to each product?
- Which payment terms apply to each product?
- Should caps, masks and gowns be listed?
- Which photos of the products may be shown, who is the author of the bottle photo, and the original file of the logo?

## Content choices

- No prices: the product pages ask visitors to phone for price and stock. Payment terms stay with the product they were published for.
- The about page keeps the firm's own text, shortened.
- `public/images/1-sticle-cu-picurator.webp` is a changed copy of the firm's bottle photo: cropped, and the caption printed over it taken out. Shoe covers and socks are shown by our own drawings only.
- The logo is redrawn as vectors (`src/components/Logo.tsx`). The drawings in `public/desene/` are ours: folded pieces with thin gaps, like the bird in the logo. They need the blue ground, which shows through the gaps.

## For the next site

- Check who made each product photo; use only the firm's own, or a drawing.
- A caption on a half-transparent black box can be undone: divide the box by its opacity (compare pixels on both sides of its edge), then fill only the letters from their neighbours, mostly in the vertical direction when the objects are upright.
- With five products or fewer, the whole range fits the first screen as a row of links; on phones it becomes a list. One file, `content/globals/range.json`, feeds the home page, the products page and "Alte produse".
- Five labels, one of them long, and a phone button fit in one bar from 1240 px.
- Code started from the `corpsolclean` branch. New blocks: `Packing`, `Products`, `Sizes`, `Specs`, `Feature`.
