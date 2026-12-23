# psident

Dental clinic in Bacău. Source: http://psident.ro/. Romanian only. A front page, three specialties and contact.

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

## Questions for the firm

- Which phone number should be shown?
- Doctors: names, specialties, photographs?
- Opening hours and e-mail address?
- Which treatments are offered now? Prices, stages, materials?
- Advice before and after surgery?
- Can you send photographs of the clinic?

## Choices

- Phone: 0234 542 212, from the banner of the page, with the area code of Bacău.
- The date of the details, 2010, stands once on each page, with a request to phone first.
- The text on cosmetic dentistry is shortened to whom it is for.
- The map link searches for the address, and its label says so.
- The site uses drawings.

## For the next site

- `src/components/Teeth.tsx` draws a row of teeth from four shapes. One list of teeth per scene gives the front page and the three specialties related pictures without any photo.
- A menu item that leads to a section of the front page needs "Acasă" in the menu too, otherwise the menu marks the section as the current page.
- Header at 320 px: a name with a line under it and the menu button need a smaller second line to fit.
