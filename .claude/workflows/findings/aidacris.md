# aidacris

Redesign prototype for Aidacris (SC Aida Cris SRL), Botiz, Satu Mare county. Official site: https://aidacris.ro/ (read on 23 December 2026: a home page and a contact page, Romanian only).

## Original menu and where each item went

The original menu is flat, so this one is flat too.

| Original | Here |
| --- | --- |
| TERMOPANE | "Termopane": `/produse` |
| JALUZELE ACCESORII | "Jaluzele și accesorii": `/produse#jaluzele-accesorii` |
| USI INTERIOR | "Uși interior": `/produse#usi-interior` |
| CLIENTI | `/despre-noi#clienti`, a marked placeholder, so not in the bar. Put "Clienți" back in the menu when the company sends its list |
| CONTACT | `/contact`, with a link to the company's own form |
| Home: Instalatii (the text is about fitting) | `/montaj` |
| Home: Despre noi | `/despre-noi` |
| Home: Catalog | one line at the top of `/produse` |
| Home: brand marks, certificates | `/#marci`; one dated paragraph on `/despre-noi` |

## Questions for the company

- Profile systems, colours, glass, prices; types of blinds and accessories; interior door models and photos?
- Service area, measuring, lead time, warranty?
- Clients and photos of works?
- Opening hours, and is there a showroom?
- Which address should be shown? The site uses Str. Mioriței 153, Botiz. Is the postal code 440183?
- Which certificates are in force?
- What does each brand supply?
- What is the building in the photo? It has no caption.

## Choices

- Production in PVC and in aluminium: from the scope of the ISO 9001 certificate, the menu and the fitting text.
- The heading above the 14 brand marks is ours; here they are not links.
- The drawing on `/montaj` is ours. The list of materials is the company's; where each one sits in the drawing is general practice.
- The statement about being first in its sector was left out.

## For the next site

- With one photo of 1800 x 400 px, a full-width band at most 400 px tall stays sharp. A flat panel standing on its lower edge gives the first screen its height.
- Three menu items can lead to one page: `SiteMenu` marks only the item without `#`.
- A logo with thin strokes at the edge of its file looks cut when traced: add a few units to the `viewBox`.
