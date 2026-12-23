# autocsi

Source: https://autocsi.ro/, read on 23 December 2026. Romanian only. Four pages, no robots.txt, no terms page.

## Original menu and where each item went

Flat, four items; the same four are in the footer. The order and labels are kept.

| Original | Here |
| --- | --- |
| Despre noi (also the home page) | `/despre-noi`; one paragraph also on `/` |
| Servicii | `/servicii`, and the list on `/` |
| Asistență | `/asistenta`; its list of eight details is also on `/` |
| Contact | `/contact`; the written form is linked, not copied |

## Open placeholders

- Opening hours (`/contact`).
- Full legal name of the firm (`/contact`).
- Prices, how long repairs take, guarantee terms (`/servicii`).
- Photographs of the garage and the team: the first screen is a drawing until the firm supplies some.
- For inspections (ITP): which vehicles are checked and how to book. The page asks visitors to phone.

## Choices

- The service list merges the three lists on the original site. "Direcție" and "Revizii" stand only in the Servicii list, "Analiză completă de siguranță" only in the side box.
- "Companie tânără" and "aproape 10 ani vechime" are left out: both depend on when the text was written. "La cele mai mici costuri" and "La noi găsiți garanția" are left out too, because they could be read as a promise of price or warranty.
- "Asistență online" means sending the car's details by telephone or e-mail. It is not roadside help.
- The original writes "Str. Bulevardul Muncii, Nr. 12"; here it is "Bulevardul Muncii nr. 12".
- The banner pictures show cars and parts of other makes, not the garage, so they are not used.
- The logo is redrawn from the published 128 px PNG: letters traced, car outline and wheel drawn again. The wheel is also the first screen, the favicon and the share image.

## For the next site

- An e-mail link can carry a ready-made list: `mailto:...?subject=...&body=...` with `\r\n` between the lines. It replaces a form that could not be sent.
- A drawing can turn with the page in plain CSS: `animation-timeline: scroll(root)` inside `@supports` and `prefers-reduced-motion: no-preference`.
- Logo, telephone number and menu button fit in one row at 320 px if the menu button has no icon there.
