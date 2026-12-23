# scutulnegruspam

Scutul Negru S.P.A.M., private ambulance service in Cluj-Napoca. Source: http://scutulnegruspam.ro/
(Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| acasa | `/` |
| despre noi: history, team, ambulances, equipment, dispatch | `/despre-noi` |
| despre noi: services and prices | `/servicii`, own menu item, because visitors look for it first |
| utile (legislation) | `/utile`, nine links to the PDFs on the official site |
| galerie foto | `/galerie-foto` |
| retea | `/retea` |
| contact, with careers | `/contact`, `#cariere` |
| contact form (reservations) | phone and e-mail on every page |
| parteneri (footer only) | `/retea#parteneri`, also in the footer |
| second row: companies of the group | `/retea` and the footer |

The original menu has no groups, so this one is flat.

## Decisions

- Main number: the one published as "Telefon". The three numbers published as "Mobil" and the fax are on `/contact`.
- Each price list says that the rates are the ones published by the firm and may change, with a request to confirm by phone. The partners carry the year 2012. No prices on the home page.
- Documents on `/utile` are named after the content of each file.
- The counties on `/retea` come from the map on the official network page. The page asks visitors to phone about services in their county.
- Photo 2 of the gallery is left out.
- Only the general company addresses are shown: the Yahoo one everywhere, `office@` on `/contact`, `scutulnegru@` on `/retea`.
- Map point: building no. 5 on Strada Paris in OpenStreetMap.

## Placeholders

- Hours in which the phone is answered (`/contact`).

## Questions for the owner

- Which number should be called for dispatch, and during which hours? Does 0264 450 795 take calls, or only faxes?
- Which prices apply now, and from which date?
- How many visits does the subscription for partners of the security company include, and in what period?
- Which services are available in each county of the network?
- Which partners should be listed today?
- Which web addresses should the other companies of the group have here?
- Which photos and which logo file should be used?

## For the next site

- Photos about 390 px wide look fine three in a row at 1184 px. Doubling them once with Lanczos and light sharpening looks better than the browser's own enlargement.
- The mark was traced from a 190 px PNG: enlarge 12 times, blur slightly, threshold at 42%, then `potrace`.
- A phone bar fixed to the bottom of small screens needs extra space under the footer, and `scroll-padding-bottom`.
