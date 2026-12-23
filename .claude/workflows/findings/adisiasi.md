# ADIS Iași (adisiasi)

Source: https://www.adisiasi.ro, read on 22 December 2026. Romanian only. Structure taken from `ecometropolitan`, with its own data, colours and first screen.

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

## Questions for the association

- Which room and address are right for visitors and job files? The site uses the Contact section (et. 1, cam. 87) and str. Ștefan cel Mare și Sfânt nr. 69.
- Which phone numbers apply? The site uses those of the Contact section.
- Which per m³ and per person values apply beside the values per tonne of 20 November 2025? Only the values per tonne are shown.
- What is the landfill capacity, and in which unit?
- Audience hours, who holds them and how to sign up; office hours?
- Phone and address of each operator; the contract in force in the city of Iași and its payment method after 4 December 2022; operator in zone 4 Hârlău?
- Collection days per town; dates for bulky and hazardous waste; household fee per town?
- From which date do the 2025 tariffs apply; annex 1 with the distinct tariffs?
- Statute after 6 December 2024; next general assembly; current state and capacity of the plants; date of the visit to Țuțora?

## For the next site

- An association's scanned decisions hold the tariffs; the service regulation holds zones, bin colours, frequency and complaint deadlines.
- For the 2019 and 2020 scans, read tariffs from the page image, not from the text layer.
- A flat logo of 512 px traced well per colour: enlarge 4 times, map to the logo's own colours, then `potrace` each colour and join the paths.
- A search that lists several towns must not pick the first one on Enter: choose only an exact name or a single match. In lists of decisions, search without the word ending ("organigramă" and "organigramei").
