# nervia (Nervia SRL, Cluj-Napoca)

Built on 23 December 2026 for https://nervia.ro/ (Romanian, with a Spanish home page).

## Original menu and where each item went

The original bar is flat; land is grouped by county on a map of Romania on its home page.

| Original item | Here |
| --- | --- |
| Acasă | `/`, the logo and the footer |
| Despre noi | `/despre` |
| Distribuitor Solar Cleaning Machinery | `/scm-solar`, "Distribuitor SCM Solar" |
| Contact | `/contact`, the highlighted button; the message form is linked |
| Clienți | `/clienti` |
| Romanian and Spanish flags | "Español" leads to `/es`, "Română" back |
| County map on the home page | the map on the first screen and the "Terenuri" dropdown |
| All plots, county lists | `/terenuri`, one section per county, then the plots already sold |
| Plot pages | `/terenuri/<plot>` for the nine plots on offer |
| Parc Industrial Nervia, Parc Logistic Turda | `/parcuri`, the "Parcuri" dropdown |

## Questions for the company

- Which plots are on offer today, and at what price? With or without VAT?
- Which lots at Biharia are free, and are they sold one by one?
- Office hours, and who answers questions about land?
- Which clients may be named, and is the list current?
- Is the distribution of SCM equipment still active?
- Current land register extracts for the plots, and the register number for Gilău and Biharia?
- Is there a newer data sheet for each plot, and one for Baciu?

Placeholder on the site: office hours and contact person (`/contact`).

## Choices

- Status and prices come from the list of all plots; every price carries its date (home page, `/terenuri`, plot pages, `/es`) and a request to phone first.
- Land register extracts are not linked. The register number stands in the technical data.
- The nine plots are in `content/plots/`, one file each. The menu, the map, both lists and the plot pages read them, so a sold plot is removed in one place. The word "nouă" in the home page, `/terenuri` and `/es` is typed by hand.
- The logo and the red `#be1e2d` come from the vector logo in the company's 2021 brochure. The brochure's font, Sen, draws ș with a cedilla, so the site uses Albert Sans.
- All photos are linked. Nothing is copied.

## For the next site

- `src/components/Plots.tsx` has a county map with links (`public/harta.svg`, from geoBoundaries, CC BY 4.0; keep the credit) and a list where a square shows each area at the same scale. Useful for land, halls or offices in several places.
- Check ș and ț in the font enlarged, not only that the subset loads: some fonts draw ș with a cedilla.
- An e-mail address in a button can be wider than a 320 px screen.
