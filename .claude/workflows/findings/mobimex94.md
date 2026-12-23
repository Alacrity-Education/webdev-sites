# mobimex94

Redesign prototype for MOBIMEX 94 SRL, furniture maker, București. Source: http://mobimex94.ro/, read 22 December 2026.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi | `/despre-noi` |
| Portofoliu, with 13 categories listed in the page | Dropdown: `/portofoliu`, then `/portofoliu/<categorie>`, same order and labels |
| Furnizori | `/furnizori` |
| Utilaje, with 4 machines listed in the page | Dropdown: `/utilaje`, then `#felder`, `#holzher`, `#panhans`, `#blum` |
| Contact | `/contact`, the one highlighted button |
| Search box | Left out: every page is in the menu and the footer |

## Open placeholders

- E-mail, opening hours, CUI and trade register number (contact page).
- Founding year.
- The quality certificates in force: the site only says to ask the company for them.

## Choices

- The home page gives no number of years and no certificates.
- The client and hotel lists, machine data and chair warranty come from the company's own pages; the warranty asks visitors to phone.
- Photos are converted copies, 630 px wide, so no layout shows them much larger. The first screen is a row of three of them: a conference table, a reception and a kitchen the company made.
- Left out: photos with a person in them, a few living-room pictures, and one conference photo that repeats another.
- Suppliers link only to addresses that still open on that brand's own site. The others are plain names.

## Questions for the company

- Is the gas museum it furnished in Mediaș or in Bazna?
- Are all the clients, hotels, supplier brands and machines on the lists current?
- Which Interspan company supplies it, and what is its address online? The name is shown without a link.
- Are the chair warranty (5 years) and after-sales period (10 years) still the same?

## For the next site

- A 200 px logo set in a standard typeface traces badly. Fit the outlines of a metric-compatible font (Liberation Serif for Times) over the original with fontTools, using the letters' bounding boxes.
- `api.openstreetmap.org/api/0.6/map?bbox=` answers for about 2 km x 1.5 km, enough to draw a street map as SVG and to check a map point against the house number.
- An SVG map in an `<img>` with a fixed height and `object-fit: cover` keeps its labels readable on phones.
