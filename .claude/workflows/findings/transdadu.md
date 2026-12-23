# transdadu (road freight, Cluj-Napoca)

Source: https://transdadu.ro/ (`index.html`, `detali.html`, `contact.html`), read on 23 December 2026. Romanian only.

## Original menu and where each item went

The original menu is flat, with three items. The order is kept.

| Original item | Here |
| --- | --- |
| HOME | Acasă (`/`) |
| DETALI | Detalii (`/detalii`): how to ask for an offer, and what the firm still has to supply |
| CONTACT | Contact (`/contact`): phone / fax, e-mail, registered office; the same data stands in every footer |

## Placeholders

- Vehicles and their capacity, countries and routes, goods carried, photos of the firm's own vehicles (`/detalii`).
- Opening hours, tax code and trade register number (`/contact`).

## Questions for the owner

- Which vehicles do you use, and what do they carry?
- Which countries and routes do you serve?
- What are your office hours?
- Is the number still used for fax too? Is there a mobile number?
- Is the registered office also the place where customers can come?
- Do you have photos of your own vehicles?
- Which details do you need from a customer to make an offer? The list in `content/company.ts` is our suggestion.

## Decisions and lessons

- The firm's facts are few, so the site has three pages and no general text.
- Header logo: the round badge with its "TD", drawn again as SVG, beside the name traced from the published logo. Blue #233AAD, grey-blue #B9C5D0 and #8CA4AD.
- The motif is the round badge: it frames the linked photo on the first screen, holds our own lorry drawing on inner pages and marks the list of offer details.
- The photo is 726 x 546 px. In a 580 px circle it stays sharp enough; a full-width picture would not.
- An empty disc beside a page title looked like a photo that had not loaded, so it holds a drawing.
- The same drawing lies behind the photo on the first screen, so the circle is not empty if the photo does not load.
- Three short menu items fit in the bar from 860 px, so that is the breakpoint in `site-menu.css`.
