# ADIS Iași (adisiasi)

Source: https://www.adisiasi.ro, read on 22 December 2026. Romanian only. No `robots.txt` (404), no terms page; the footer holds a year and a name. Structure taken from `ecometropolitan`, with its own data, colours and first screen.

## Original menu and where each item went

The original is one page with six flat items and no groups.

| Original | Here |
| --- | --- |
| Acasa | logo and footer |
| Despre (scop, Obiective, Atribuții, Obligații) | Despre: `/despre`; job notices from the front page: `/anunturi` |
| Documente: General | Documente: `/documente` |
| Documente: Hotarâri Adunarea Generală | Documente: `/hotarari` |
| Documente: Decizii Consiliul Director | Documente: `/decizii` |
| Galerie (6 albums) | `/galerie` |
| Conferinte (5 events) | `/conferinte`; the text about the Țuțora centre also in `/smid` |
| Contact | `/contact`; the form is linked on the official site |

New group "Pentru locuitori", in the place of Acasa: `/operator`, `/colectare-separata`, `/tarife`, `/sesizari`, `/audiente`.

## Where the facts are

- `content/zone.json`: the four collection zones and 98 towns, from the regulation of December 2017 (preamble and art. 19).
- `content/hotarari.json`, `content/decizii.json`: every decision by meeting, with shortened titles, read from the documents. One PDF holds a whole meeting, sometimes two. `url: null` leads to the official Documents section instead of the file.
- Tariffs: general assembly decisions of 2019 to 2025, figures checked on the page images.
- Bin colours, collection frequency, complaint deadlines: the 2017 regulation.

## Differences between official sources, and what we used

- Room: the Contact section has "et. 1, cam. 87", older documents "camera 172". Contact is used.
- The job notice of 4 October 2024 asks for files at str. Elena Doamna nr. 35; the letterheads of November 2025 keep str. Ștefan cel Mare și Sfânt nr. 69, which is used.
- Phone: older documents have other numbers; Contact and the 2025 letterheads agree.
- The decision of 20 November 2025 repeats the per m³ and per person values of 6 December 2024 beside new values per tonne. Only the values per tonne are shown.
- The landfill capacity in the 2016 text has an unclear unit and is left out.

## Open placeholders

Audience hours, who holds them and how to sign up; office hours; phone and address of each operator; the contract in force in the city of Iași and its payment method after 4 December 2022; operator in zone 4 Hârlău; collection days per town; dates for bulky and hazardous waste; household fee per town; date from which the 2025 tariffs apply; annex 1 with the distinct tariffs; statute after 6 December 2024; next general assembly; current state and capacity of the plants; date of the visit to Țuțora.

## For the next site

- An association's scanned decisions hold the tariffs; the service regulation holds zones, bin colours, frequency and complaint deadlines.
- Scans of 2019 and 2020 had a text layer full of errors: read tariffs from the page image.
- A flat logo of 512 px traced well per colour: enlarge 4 times, map to the logo's own colours, then `potrace` each colour and join the paths.
- A search that lists several towns must not pick the first one on Enter: choose only an exact name or a single match. In lists of decisions, search without the word ending ("organigramă" and "organigramei").
