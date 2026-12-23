# psident

Dental clinic in Bacău. Source: http://psident.ro/, read on 23 December 2026. Romanian only.
The official site is one page, last changed in June 2010, so the site is small: a front page,
three specialties and contact.

## Original menu and where each item went

Four tiles, no groups and no dropdowns, so the menu here is flat, in the same order and with the same labels.

| Original item | Here |
| --- | --- |
| Reabilitare orală complexă | `/reabilitare-orala-complexa` |
| Chirurgie dento alveolară | `/chirurgie-dento-alveolara` |
| Estetică dentară | `/estetica-dentara` |
| Echipa medici | `/#echipa` |
| Servicii oferite (section of the front page) | `/#servicii` |
| Contactează-ne (section of the front page) | `/contact`, and the last band of every page |

"Acasă" was added. The treatments on the specialty pages are the ones in the clinic's list of services;
nothing was added to them.

## Open placeholders

- Doctors: names, specialties, photos.
- Opening hours and e-mail address.
- Prices, stages of treatment and materials; list of cosmetic treatments; advice before and after surgery.
- Photos of the clinic: the site uses drawings; marked under "Echipa medici".

## Decisions

- Phone: 0234 is used. The clinic writes 0234-542212 in the banner of its page, and it is the code for Bacău and of the fax; the contact lines of the same page have 0231. "Contact" asks the clinic to confirm the number.
- The information is from 2010. This stands beside the services and the contact details, with a request to phone first.
- The sentences about results in the text on cosmetic dentistry were left out.
- The map link searches for the address, and its label says so.

## For the next site

- `src/components/Teeth.tsx` draws a row of teeth from four shapes. One list of teeth per scene gives the front page and the three specialties related pictures without any photo.
- A menu item that leads to a section of the front page needs "Acasă" in the menu too, otherwise the menu marks the section as the current page.
- Header at 320 px: a name with a line under it and the menu button need a smaller second line to fit.
