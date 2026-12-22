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
- Founding year: the official text gives a number of years but no date.
- Which quality certificates are valid now: the three shown officially expired in 2010 and 2011.

## Choices

- The home page gives no number of years and no certificates.
- Client and hotel lists, machine data and the chair warranty are undated, and each says so beside the source.
- "Muzeul Gazului" stands at Mediaș in one official list and at Bazna in the other. Both are kept as written, and each page says so.
- Photos are converted copies, 630 px wide (809 px for the first screen), so no layout shows them much larger.
- Left out: photos with a person in them, a few living-room pictures, and one conference photo that repeats another.
- Suppliers link only to addresses that still open on that brand's own site. The others are plain names.

## For the next site

- A 200 px logo set in a standard typeface traces badly. Fit the outlines of a metric-compatible font (Liberation Serif for Times) over the original with fontTools, using the letters' bounding boxes.
- `api.openstreetmap.org/api/0.6/map?bbox=` answers for about 2 km x 1.5 km, enough to draw a street map as SVG and to check a map point against the house number.
- An SVG map in an `<img>` with a fixed height and `object-fit: cover` keeps its labels readable on phones.
