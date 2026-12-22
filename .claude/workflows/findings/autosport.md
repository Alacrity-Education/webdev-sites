# autosport

Source: https://autosport-service.ro/ (Romanian `/ro`, Hungarian `/hu`), read on 22 December 2026.
No robots.txt, terms page or copyright notice.

## Original menu and where each item went

The original has no dropdowns: a header link (Contact, RO, HU), four tiles on the home page, a footer menu
(Service, Piese de schimb, Accesorii, Offroad, Contact) and a sub-menu on each category page. The dropdowns here group those sub-menus.

| Original | Here |
| --- | --- |
| Service: Service partener ACC, Mecanica auto, Electrica-electronica, Tinichigerie/vopsitorie, ITP, Service roti/anvelope | `/service` and one page each |
| Service: Promotii (empty) | placeholder on `/service#promotii`, not in the menu |
| Piese: Piese import, Piese Dacia, Uleiuri Kross, Baterii Rombat | sections of `/piese-de-schimb` |
| Accesorii: Tuning auto, Acc. Clasice, Lady Line, Iarna-vara, Acc. Dacia | sections of `/accesorii`; each sub-category links to its official page |
| ATV/MOTO (also "Offroad"): ATV, UTV, MOTO, XTV | `/atv-moto/...`, one page per vehicle (48) |
| ATV/MOTO: Accesorii | `/atv-moto/accesorii`, categories link to the official pages |
| ATV/MOTO: Echipament, Snowmobil (empty) | placeholders on `/atv-moto/accesorii` and `/atv-moto` |
| Credit banner on the home page | `/atv-moto/plata-in-rate` |
| Contact, with a message form | `/contact`, with e-mail addresses in place of the form |
| Search box | not rebuilt |

## Open placeholders

ITP fee and hours, shop hours, current promotions, TBI Pay terms, snowmobiles, rider equipment, photos of four models
(Linhai LandForce 550 and 650, Segway AT10 L and AT10 WL), technical data of the Sportsman Touring 570 T3b.

## Choices between official pages

- Linhai 500 Pro Max and 420 ProMax: the lower prices were an offer valid until 31 August 2025, so the usual prices are shown.
- Dacia parts phone: the Contact page number is used; the Dacia product page gives the import parts number.
- ATV e-mail: the Romanian Contact page gives magazin@, the Hungarian one a named mailbox. The shared address magazin@ is used in both languages.
- Linhai M565L Pro Max: the page shows 6,650 € reduced to 6,199 €, with no end date, so both prices are shown.
- Second service number (0744 898 927): only on the Service page, shown as such.
- Oil change: 10,000 km on the Romanian page, 10,000 to 15,000 km on the Hungarian one. Each language keeps its own.

## For the next site

- Category pages may show only one brand: open each brand and every page number before calling a category empty.
- `content/vehicles.json` holds prices and data as published that day; `source` is the official page of each vehicle.
- PNG photos over 1 MB became WebP copies in `public/images`; all other photos are linked.
