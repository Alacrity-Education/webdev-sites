# mccautoglass

Source: https://mccautoglass.ro/. Romanian only.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order. The footer repeats it.

| Original item | Here |
| --- | --- |
| MCC AutoGlass S.R.L. (home) | `/`, labelled "Acasă" |
| Servicii | `/servicii`: kinds of glass, `#la-domiciliu`, `#garantie`, `#marci`, `#decontare`, `#tarife` |
| Galerie foto | `/galerie-foto`: six work photos and the team text |
| Întrebări frecvente | `/intrebari-frecvente`, answered with facts from the firm's other pages |
| Contact | `/contact`: e-mail address and three telephones |

## Questions for the firm

- What do the usual works cost?
- Which insurers do you settle with directly, and which documents are needed?
- Tax number and trade register number?
- Are the hours, the guarantee and the makes of glass the ones shown?

## Choices

- Hours, guarantee, makes, mobile service and insurance settlement carry their year, 2010, and a request to phone.
- Insurers are not named: visitors ask by phone.
- "Peste 15 ani" of experience is written as counted in 2008.
- Saturday hours are for the mobile service.
- Photos are linked, and only those that show the firm's own work are used.
- The logo is traced; the double bar beside the home page title comes from it.
- The map link is a search for the full address.

## For the next site

- Photos of 800 x 600 are sharp enough beside the text (about 710 px wide) but not across the whole screen. Large type can fill the width instead.
- A letter traced from a small logo without smooth edges comes out lumpy; the Mitchell filter, a blur of 7 px at 12 times the size and `potrace -a 1.2 -O 3` smooth it enough for a header.
- An icon button in the header shrinks at 320 px unless it has `flex: none`.
