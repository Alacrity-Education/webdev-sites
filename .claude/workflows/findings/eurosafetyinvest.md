# eurosafetyinvest

Source: https://eurosafetyinvest.ro/ (read on 23 December 2026). Static site in Romanian: a top bar with three pages and
a left column with five product groups and 32 categories.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| despre noi (also the home page) | Despre noi `/despre-noi`; the home page has its own content |
| comenzi | the menu's button, `/comenzi`, with a list of picked products that opens as an e-mail |
| contact | `/contact` |
| Protectia Capului: Casti, Antifoane, Viziere, Ochelari, Masti semimasti filtre, Sisteme de respirat, Sepci, Caciuli | dropdown "Protecția capului", `/produse/protectia-capului/…` |
| Protectia Corpului: Costume salopeta, Halate, Combinezoane, Tricouri, Veste, Pelerine, Haine vatuite, Hanorace geci | dropdown "Protecția corpului", `/produse/protectia-corpului/…`, plus "Confecții și inscripționare" `/inscriptionare` |
| Protectia Mainilor: Manusi cauciuc, textile, piele, electroizolante | dropdown "Protecția mâinilor", `/produse/protectia-mainilor/…` |
| Protectia Picioarelor: Pantofi, Bocanci, Cizme, Paslari | dropdown "Protecția picioarelor", `/produse/protectia-picioarelor/…` |
| Siguranta Muncii: Detectoare, Echipamente de sudura, Protectie termoizolanta, Lucru la inaltime, Prim ajutor, Indicatoare, Instingtoare, Diverse | dropdown "Siguranța muncii", `/produse/siguranta-muncii/…` ("Stingătoare") |

The category page keeps the group's list at the left, as on the original. `/inscriptionare` gathers what the firm says about
its own workshop and about printing on eight category pages. `/produse` has the search.

## Content choices

- 197 products; 223 linked pictures (218 from the catalogue, 5 group drawings); diacritics added, model names, codes, sizes and standards kept as published.
- Each product starts with its name and code, then the description.
- Two products, helmet 116-F9 and boots 43-IT, carry a visible request to confirm the standard or the voltage.
- The texts keep to what describes each product. One sign picture and two statements about users of the alcohol tester are not used.
- The organisations the firm printed for are listed as text.
- The drawing on the first screen is the firm's own illustration (`images/categorii/corp.jpg`), traced as `public/santier.svg`; the cone is ours, after the one on its fifth group page. The logo is redrawn from `images/sigla.gif`.

## Placeholders

Opening hours, map point, prices and availability, delivery, payment, minimum order, printing times and logo format, year
founded, CUI and trade register number, certificates in force, photos of the premises and of printed clothing.

## For the next site

- A drawing with two or three flat greys traces well: enlarge 12 times, threshold, `potrace`, one shape per run. Paint over the neighbouring shapes first and draw straight ones by hand.
- One traced shape can light up in parts: the same `<use>` again inside a `clipPath`, in another colour.
- A script can add Romanian diacritics to a catalogue: a word list plus a few phrase rules ("rezistenta" is a noun or an adjective, "cat" is "cât" or "cat."). Then compare every figure and every word with the source.
- Products with no code and the same name need a label ("poza 2") in an order list.
- Put pictures already downloaded for checking into the cache of `tools/lib.mjs` (sha1 of the address): the browser tests then ask the source for nothing.
- Five long group names, two links, a search icon and a button fit at 1280 px with a semi-condensed font at 15 px and a 40 px logo.
- `:target` styles do not apply after a `next/link` click. Search results that should mark one product need a plain `<a href>`.

## Questions for the company

- Which standard applies to helmet 116-F9?
- What is the working voltage of the 43-IT boots?
- Which printing clients may the page name, and from which years?
- Which certificates are in force?
