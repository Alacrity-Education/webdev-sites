# hanuldinmeri

Redesign proposal for the guest house and restaurant Hanul din Meri (SC CRIVAS SRL), Buciumeni, Dâmbovița, http://hanuldinmeri.ro/.
Romanian only, as on the original. Six pages. Sister of `hotelmaxim`.

## What was read, 22 December 2026

All six pages of the site. There is no `robots.txt` file and no terms page; the footer has a general copyright line of the company.
The pages carry no visible date. The server gives the last change of each: Servicii 10 May 2015; Locatie 15 July 2013; Galerie 4 July 2011; home, Rezervari and Contact 25 February 2018.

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

## Open placeholders (dashed boxes on the pages)

1. Room rates, bed types, whether breakfast is included, the official classification.
2. Restaurant opening hours, menu and prices.
3. Check-in and check-out times, payment, cancellation terms.
4. Street and number. The inn publishes the locality, the postal code and GPS coordinates.
5. Newer photos: the albums are from 2009 to 2011.

There is no logo file. The name in the header is set in Cabin, beside an apple drawn for this proposal.

## Choices to know

- Restaurant and rooms have equal weight: two equal columns on the home page (`pair` block), a section each on `/servicii`.
- Capacities and facilities come from an undated page, so each block that shows them asks visitors to phone first.
- Horses and sleighs appear only in photos. No text offers rides, so none is mentioned here; the captions only describe the picture.
- The attractions are a list without photos. One original caption, "Hollywood Style - Pucioasa", is left out because the page does not say what the place is.
- The rates box of the original Servicii and Rezervari pages is placeholder 1 here.
- The contact page gives the general booking number and both e-mail addresses. The entry with the owner's name and personal number is not repeated.
- The photos are converted to WebP in `public/images/`, 480 px wide as published. The first photo is the background of the official pages, put together from its three parts (760 × 400).
- Brown `#605040` and beige are the colours of the official website. The first photo fades into exactly this brown, so do not change `--dark` alone.

## For the next site

- A site background cut into pieces by its CSS can be the largest photo available: look in the stylesheet, not only in the pages.
- When the largest photos are 480 px, limit the columns that hold them to about 32rem instead of stretching them.
- Compared with the model, this branch has no second language, so the texts in `content/` are plain strings, and the blocks for rates, routes and guestbook are gone. For a sister with two languages start from `hotelmaxim`.
