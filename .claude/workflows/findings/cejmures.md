# CEJ Târgu Mureș (cameramures.com)

Sources read on 22 December 2026: cameramures.com (`robots.txt` answers 404, so nothing is refused; footer "Copyright © 2005 - 2026 CEJ Târgu Mureș"; no text forbids reuse), its conference PDFs and photo archive, and the edition pages on ccdsu.ro. Romanian only.

## Original menu and where each item went

The original has a flat bar of ten items and a second bar of three. They are grouped here, with the original labels and order kept.

| Original | Here |
| --- | --- |
| Acasă (2026 conference) | `/` (logo); the conference is `/conferinta-2026` |
| Competențe (map, ten courts) | Executori > `/competente` |
| Executori | Executori > `/executori`; ended, suspended and associated: `/dosare-preluate` |
| Legislație | Legislație > `/legislatie` |
| Informații utile | Informații utile > `/atributii` |
| Conducere | Camera > `/conducere` |
| Evenimente | Evenimente > `/evenimente` |
| Licitații | Informații utile > `/licitatii`, links to executori.ro |
| Membri, Autentificare | header button "Autentificare", external; Camera > `/membri` |
| Contact | `/contact`; the official form is linked |
| Taxe Timbru | Legislație > `/taxe-timbru` |
| Creanțe salarii | Legislație > `/creante-salarii` |
| Utilitare, IDPlug Manager | Informații utile > `/utilitare`, `/utilitare#idplug` |

`/onorarii` and `/reclamatii` are new: visitors look for them. They hold only what the Chamber publishes, plus a placeholder.

## Choices between sources

- Bailiffs in office: the official list (21). Wächter Juliánna-Enikő is in the Comisia de cenzori on the leadership page and among ended functions on the list. Both are shown, with a note.
- Conference hours: the programme PDF of 27 August 2026, 11:25. The booklet made earlier that day has other hours for 29 August.
- Dates: announced for 27–29 August; the photo archive has folders for 28 and 29 August.
- Locality names use today's spelling (â). The search also accepts î, no diacritics and hyphens.
- Editions 2009–2017 on ccdsu.ro are linked at their `.php` address.
- The list also gives www.huruba.ro for Hurubă Eugen. It answered 403, so only www.executare.eu is linked.
- "Adrese utile" on the Utilitare page has no link here; ask the Chamber for the list.
- Address of Vlas, "1 Dec 1918", is written in full.

## Open placeholders

Office hours of the Chamber and of each bailiff; complaint procedure; table of fees; decisions; courses; length and start of mandates; publication date of the conference volume.

## Not checked

legislatie.just.ro, portal.just.ro and ujmag.ro refuse ClaudeBot, and monitoruloficial.ro answered 403, so these links were taken from the official pages and not opened. Open statistici.insse.ro and the bailiffs' own sites once by hand before a presentation.

## For the next site

- The example in a search field should give a result: "Sovata" led to a court with no bailiff in office.
- `public/harta.svg` holds the ten court districts, joined from OpenStreetMap commune boundaries with shapely (`coverage_simplify` keeps shared borders identical). Communes that are not in the official list went to the district around them, so the map is marked as approximate. OSM lists the commune Cozma as "Socolu de Câmpie".
- Overpass answers 406 to curl's default name and is often full: give a generic client name and retry with pauses.
- A large photo archive can be read in part: Python's `zipfile` over HTTP `Range` requests lists it and takes single photos.
- `content/executors`, `content/courts` and `content/board` hold the register, the localities and the leadership.
- A footer with seven columns needs 1200 px.
