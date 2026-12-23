# hanuldinmeri

Prototype for the guest house and restaurant Hanul din Meri (SC CRIVAS SRL), Buciumeni, Dâmbovița, http://hanuldinmeri.ro/.
Romanian only, as on the original. Six pages. Sister of `hotelmaxim`.

## What was read, 22 December 2026

All six pages of the site.

## Original menu and where each item went

The original menu is flat, so this one is flat too, in the same order. Only Rezervări moved to the end, as the one highlighted button.

| Original | Here |
| --- | --- |
| Acasa | `/` |
| Galerie | `/galerie`, 45 of the 62 photos in the original four albums, with links to the full gallery and to the Facebook page |
| Servicii | `/servicii`: `#camere`, `#restaurant`, `#terasa`, `#dotari` |
| Locatie | `/locatie`: `#acces`, `#atractii` |
| Rezervari | `/rezervari`, leads to the inn's own form, phone and e-mail |
| Contact | `/contact` |

## Questions for the inn (dashed boxes on the pages)

- What are the room rates and bed types, is breakfast included, and what is the official classification?
- Which opening hours, menu and prices does the restaurant have?
- Which check-in and check-out times, ways to pay and cancellation terms apply?
- What are the street and number? The site gives the locality, the postal code and GPS coordinates.
- Which other photos should the site show?
- Does the inn offer rides with horses or sleighs?
- What is "Hollywood Style - Pucioasa" among the attractions?

The name in the header is set in Cabin, beside an apple drawn for this site.

## Choices to know

- Restaurant and rooms have equal weight: two equal columns on the home page (`pair` block), a section each on `/servicii`.
- Each block that shows capacities and facilities asks visitors to phone first.
- No rides are mentioned; the captions of the horses and sleighs only describe the pictures.
- The attractions are a list without photos. The caption "Hollywood Style - Pucioasa" is not used.
- The contact page gives the general booking number and both e-mail addresses.
- The photos are converted to WebP in `public/images/`, 480 px wide as published. The first photo is the background of the official pages, put together from its three parts (760 × 400).
- Brown `#605040` and beige are the colours of the official website. The first photo fades into exactly this brown, so do not change `--dark` alone.

## For the next site

- A site background cut into pieces by its CSS can be the largest photo available: look in the stylesheet, not only in the pages.
- When the largest photos are 480 px, limit the columns that hold them to about 32rem instead of stretching them.
- Compared with the model, this branch has no second language, so the texts in `content/` are plain strings, and the blocks for rates, routes and guestbook are gone. For a sister with two languages start from `hotelmaxim`.
