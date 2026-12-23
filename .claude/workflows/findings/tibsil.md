# tibsil

Romanian and Hungarian, one root layout per language. Read on 22 December 2026.

## Original menu and where each item went

The original has no dropdowns: a top bar and a grid "Produsele noastre" under it.

| Original | Here (Hungarian page under `/hu/`) |
| --- | --- |
| Despre noi (home) | `/` and `/despre-noi` |
| Promoții | `/promotii` |
| Modele case 3D | `/modele-case-3d` |
| Avantaje | Avantaje > `/avantaje` |
| Contact | button `/contact`; both official forms (contact, house offer) are linked |
| Ofertă de preț (box beside the pages) | linked from `/contact` and step 3 of `/cum-comandati` |
| Produsele noastre (10 items) | "Produse" dropdown, same order and labels; Mansarde is a section of `/alte-produse` |
| De ce o casă din lemn? | `/avantaje#de-ce`, with a link to the full text |
| Cum puteți? | Avantaje > `/cum-comandati` |
| Prezentare compoziției pereților | Avantaje > `/compozitia-peretilor` |
| Politica de prelucrare a datelor, English, Facebook | external links in the footer |

English is linked, not copied.

## Questions for the company

- Can the company send its logo (we use our own sign and the name in text) and photos of Scaun Bella and Pat din lemn Bella?
- What are the opening hours, and are visits possible?
- How long does the promotion last, and do prices include VAT?
- What are the usual delivery time, advance payment and warranty?
- What are the U values of the walls, and the sizes and prices of furniture, pergolas, terraces, attics and the saunas shown in photos?
- What are the areas of the Gordius and Ella houses? Gordius: 86 m² and 88 m²; Ella: 53 m² and 38 m². Both are shown, with a note.
- Is the second fence model a fence or a gate?
- What do the pairs of figures of hot tub model 2 (1800 / 600 mm) mean?

## Choices

- Building time: 3-4 weeks to the semi-finished stage (Avantaje), a few days or weeks for the wooden parts (De ce). Both are shown with their meaning.
- Wood: "molid" in Romanian, "fenyő" in Hungarian.

## For the next site

- `robots.txt` closes `/images/` and `/fancybox/`: nothing there was opened, linked or copied. The photos come from `/photos/`, which is open, and are linked. All drawings are ours (`src/drawings/`).
- Each model has its photo in `content/models/`. Pages name a model (`{"list": "houses", "name": "Casa Deva"}`) and get its photo and alt text. `src/components/Photo.tsx` shows the drawing when a photo is missing or does not load.
- Photos with people in swimwear or towels were left out (saunas, two pieces of furniture). Look at every photo before linking it.
- Where two models share a row on a page, take the photo by its link title and file name, not by the nearest heading.
- Outlines at one common scale, computed from published sizes, are a useful picture for a catalogue (`src/blocks/Models.tsx`, `HouseGrid.tsx`).
- Counts on the cards are computed from `content/models/`, so the home page cannot disagree with the lists.
- Two languages without a wrong 404 page: `src/app/(ro)`, `src/app/hu`, `global-not-found.tsx` and `experimental.globalNotFound`.
- Pages laid out as tables lose the pairing of name and size in extracted text. Match them by position on screen.
- A random port can still belong to another site. Ask the system for a free one and check the page title.
