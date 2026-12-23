# mccautoglass

Source: https://mccautoglass.ro/, read on 23 December 2026. Romanian only, five pages. The copyright line is from 2010; there is no terms page.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order. The footer repeats it.

| Original item | Here |
| --- | --- |
| MCC AutoGlass S.R.L. (home) | `/`, labelled "Acasă", because the logo beside it already carries the name |
| Servicii | `/servicii`: kinds of glass, `#la-domiciliu`, `#garantie`, `#marci`, `#decontare`, `#tarife` |
| Galerie foto | `/galerie-foto`: six work photos and the team text. No link to the original gallery: what is not shown here is left out on purpose (see Choices) |
| Întrebări frecvente | `/intrebari-frecvente`. The original announces future articles; the questions here are answered only with facts from the firm's other pages |
| Contact | `/contact`. The contact form is replaced by the e-mail address and three telephones |

## Open placeholders

- Prices.
- Documents needed for direct settlement with an insurer, and the current list of insurers.
- Tax number and trade register number.
- Confirmation of the hours, guarantee and makes of glass, all published in 2010. Every page that shows them gives the year and asks the visitor to phone.

## Choices

- The Services page shows seven insurers by logo (Allianz-Țiriac, Ardaf, Generali, Asirom, BCR Asigurări, Astra, Omniasig). The list dates from 2010, so the pages name none and ask the visitor to phone.
- "Peste 15 ani" of experience was counted when the firm was founded in 2008, and is written that way.
- Saturday hours are for the mobile service only. Sunday is not mentioned by the firm, so it is not in the table.
- The mobile service is free of charge in the firm's words ("nepercepându-se pentru acest lucru nicio taxă"); nothing is said about the price of the fitting itself. Every page that says so gives the year 2010 and asks the visitor to confirm by phone.
- Windscreen chip repair is not described as a service, so it is not offered here.
- The slogan "calitate maximă la costuri minime" is left out.
- Photos are linked. Two work photos are left out because other companies' names or flags are visible (`bd691941`, `bae10e1f`); the second slideshow shows motor-show cars, not the firm's work. The place where the photos were taken is not named.
- The logo is traced from the page background and its right-hand bars are shortened. The double bar beside the home page title comes from it.
- The map link is a search for the full address.

## For the next site

- Photos of 800 x 600 are sharp enough beside the text (about 710 px wide) but not across the whole screen. Large type can fill the width instead.
- A letter traced from a small logo without smooth edges comes out lumpy; the Mitchell filter, a blur of 7 px at 12 times the size and `potrace -a 1.2 -O 3` smooth it enough for a header.
- Before linking to a page "for all the photos", open it in a browser and check that visitors see them.
- An icon button in the header shrinks at 320 px unless it has `flex: none`.
