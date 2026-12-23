# mancarmotors

Source: http://mancarmotors.ro/, all 9 pages, read on 23 December 2026. Romanian only. The pages carry no date.
Structure taken over from `automobileviena`; menu, order of the home page, colours, photos and all facts are this firm's own.

## Original menu and where each item went

The original menu is a flat list of eight items plus a Contact button. It stays flat, in the same order.

| Original | Here |
| --- | --- |
| despre noi (home page) | `/` and `/despre-noi` |
| electrica | `/service#electrica` |
| mecanica | `/service#mecanica` |
| directie | `/service#directie` |
| ITP | `/itp` |
| tinichigerie | `/service#tinichigerie` |
| vopsitorie | `/service#vopsitorie` |
| service roti | `/service#roti` |
| CONTACT (button) | `/contact`; the message form is a link to the official page |
| Photo grid under "despre noi" and "service roti" | `/despre-noi`, Fotografii |

## Open placeholders

- Opening hours of the workshop and of the inspection station.
- Inspection: prices, vehicle categories, documents to bring.
- The exact point on a map. The map link is an address search.

## Choices

- Turbochargers: the 1-year guarantee and the "over 30 types in stock" are shown with their source and a request to confirm by phone.
- Paint brand written "MaxMeyer", as on the signs in the firm's photos; the text page spells it "MAX MAYER".
- The second number under Fax (0241 619 338) stays a fax number.
- The firm's statement about its size compared with other workshops is left out.
- Photos are WebP copies, since our pages load over https. Two number plates that could still be read are covered, as the firm did on the others. Photos that show another company's name and phone, the office staff, or that the firm no longer displays are left out.
- "EDPF off" from the original electrics list is not shown; "regenerare filtre particule", on the same line, is.
- Logo: the emblem is redrawn as polygons over an enlarged copy; the lettering is set in Archivo Expanded, close to the original.
- The home page shows the seven services as white doors on a blue wall, after the building, where "DIRECTIE" and "ITP" are painted on the doors.

## For the next site

- `SiteMenu` with several flat items leading to sections of one page marks all of them as current. Here a small scroll listener marks only the section on the screen (`section` in `SiteMenu.tsx`).
- A tiny logo whose lettering traces badly: draw the shapes by hand and set the text with fontTools in a similar font.
- Archivo has a width axis (62 to 125) and Romanian letters: `axes: ['wdth']` and `font-stretch` give wide headings from one file.
