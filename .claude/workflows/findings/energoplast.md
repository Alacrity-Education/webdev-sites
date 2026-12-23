# energoplast

Source: https://energoplast.ro/. Romanian only. Read on 23 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Produse | Produse (dropdown), "Toate produsele" `/produse` |
| Produse > Auto > autoturismul Dacia | `/produse/auto#autoturismul-dacia` |
| Produse > Auto > autoutilitare | `/produse/auto#autoutilitare` |
| Produse > Auto > autocamioane | `/produse/auto#autocamioane` |
| Produse > Auto > autocare și autobuze | `/produse/auto#autocare-si-autobuze` |
| Produse > Auto > tractoare | `/produse/auto#tractoare` |
| Produse > Construcții | `/produse#constructii` |
| Produse > Obiecte sanitare | `/produse#obiecte-sanitare` |
| Produse > Sport și agrement | `/produse#sport-si-agrement` |
| Produse > Domenii publice | `/produse#domenii-publice` |
| Contact | `/contact`; the form is linked, not copied |

"Modele și matrițe la comandă" stands at the end of the company's home page. Here it is a section of `/produse`, with its own menu entry.

## Decisions

- Five pages: each product group is a short list, so the groups are sections of one page.
- The vehicle work is dated, so its page and the list on the home page carry "1994 – 2005" in the heading.
  Entries without a date have a subject instead of a year.
- The drawing on the first screen shows the three steps the company names: mastermodel, matriță, piesă. It is ours, and shows no real product.
- The logo is redrawn from the company's header picture. Colours: blue from the logo, yellow from the painted parts.
- Two header pictures are cropped and enlarged copies in `public/images/`. All other photos are linked.
- "Scaune pentru stadioane", "săli de spectacol" and "teatre de vară" are one item: seats for these places.

## Open placeholders

- Photos of the sanitary items
- Street and number, opening hours

## Questions for the company

- Which of the listed products do you make today?
- What is the full postal address, and what are the opening hours?
- Do you have photos of the sanitary items, and larger photos of the other products?
- Are the three phone numbers and the contact person current?
- Do you want the registration number and tax code on the contact page?
- What do the three Mitsubishi L200 photos on the Dacia page show: your canopy, or something else? They are left out here.
- Is the carbon-fibre tray for the Dacia pick-up meant to protect the load bed?

## For the next site

- An exploded drawing can be computed: one cross-section, extruded along one slanted vector, faces sorted by their
  position along that vector. The SVG stays under 15 KB and is sharp at any size.
- Photos that exist only at 180 px look right at 180 px, several side by side. Do not stretch them.
- A dropdown that mixes a group with plain links reads best as a grid: the group in one column, the links in the other.
  On phones, indent the group's links, or the links after it seem to belong to it.
- A no-break space after an en dash does not stop a line break there ("1,5 –" / "3 tone"). Put a word joiner (U+2060) between them.
- `crawl.mjs` reports linked photos whose server sends another content type than `image/*`. Check those in a real browser.
