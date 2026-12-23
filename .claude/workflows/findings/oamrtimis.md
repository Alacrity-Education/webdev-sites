# oamrtimis: OAMGMAMR Filiala Timiș

Source: https://www.oammr-timis.ro/, read on 22 December 2026. `robots.txt` allows the pages used.
Romanian only.

## A sister site for another branch

All facts of the branch are in one file, `content/globals/filiala.json`: name, address, hours and closures,
people, accounts, dues, fees, the documents for the yearly licence, the last exam session, forms, notices, jobs, archive.

- Pages in `content/pages/` take these facts in two ways: `{{contact.phone}}` in any text or address, and blocks that
  draw a part of the file (`office`, `avizFacts`, `avizGroups`, `dues`, `fees`, `accounts`, `notices`, `exam`, `council`, `jobs`, `archive`, `forms`).
  An unknown `{{name}}` fails the build.
- `content/globals/national.json` holds the addresses of national acts and platforms. The acts are the copies on the Timiș website.
- `content/globals/header.json`: the menu, with the licence year taken from the branch file.
- Header, footer and page titles read the branch file too.

To start another branch: replace `filiala.json`, the photos (`content/media/`, captions in `content/pages/galerie-foto.json`)
and `public/og.jpg`. Then read these pages against that branch's own website, because they summarise the Timiș version
of a national rule or mention one of its notices: `certificat-de-membru`, `duplicat-certificat`, `certificat-de-status-profesional`,
`recunoastere-calificari` (notice of 26.02.2026), `educatie-medicala-continua`, `grad-principal`, `transfer`, `reatestare`, `legislatie`, `linkuri`,
and every `missing` block.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/`: tasks, valid notices, hours; the long list of notices is on `/anunturi` |
| Legislație | `/legislatie`, grouped by subject; the acts of 2001–2014 by one link to the official page |
| Informații (group) | the same group, in two parts |
| Conducerea Filialei Timiș | `/conducere` |
| Tipizate | `/tipizate`, with the forms from the other pages |
| Certificat membru OAMGMAMR; Eliberare duplicat | `/certificat-de-membru`; `/duplicat-certificat` |
| Cotizația de membru (linked from the certificate page), bank account | `/cotizatie` |
| Retragerea sau suspendarea din Ordin | `/suspendare-retragere` |
| Jurământ | `/juramant` |
| Examene / Concursuri | `/grad-principal`, written from the 2026 notices |
| Card profesional | `/recunoastere-calificari#card-profesional` |
| Reatestare | `/reatestare`, with the national page linked |
| Publicații creditate | `/educatie-medicala-continua#publicatii` |
| Linkuri; Filiale OAMGMAMR | `/linkuri`, a checked selection of the addresses |
| Locuri de muncă | `/anunturi#locuri-de-munca`, without the recruiters' contact details |
| Evenimente, year archive | `/anunturi`; years before 2026 are external links |
| Educație Medicală Continuă; Înscriere la cursuri | `/educatie-medicala-continua`, `#inscriere` |
| Contact | `/contact` |
| Recunoaștere calificări; Certificat de status profesional | same names, group „Certificate” |
| Galerie foto | `/galerie-foto` |
| Calendar (date picker) | not carried over |

The menu keeps the label „Evenimente”; its page is titled „Evenimente și anunțuri”.

New pages: `/aviz-anual` (first in the group Informații and the highlighted button; from the notice of 13.10.2026) and `/transfer`.

## Sources used

- Dues: the page shows the sums of the branch page and Hotărârea 31/2017.
- ReviSal report: the wording of the 2027 notice and the 2027 form are both quoted.
- Volunteers: the 2027 list is quoted.
- Electronic recognition documents: the version of the home page (ROePAS); PCUe is mentioned.
- Hours: 9–16 for the public, 10–16 for licences, each under its own name.

## Questions for the branch

- Do e-mails sent during the closure (23.12.2026–12.01.2027) count from the day they are sent?
- What are the dues today, and who is exempt from the ReviSal report?
- For which year must the volunteers' contracts be valid?
- Transfer: documents, fee, duration, arriving members?
- Duplicate: request form, account, duration? How long do membership and status certificates take?
- Recognition: which request form, which lists for midwives and other specialities, and how long?
- Exam 2027: dates, fee, topics? Which courses are held in 2027, and what are the reattestation committee dates and file?
- What is the current term of the council?

## For the next site

- Notices have `date` and `validUntil`; the browser moves them from valid to past. The closure hides itself after its last day.
- `openStatus` in `dates.ts` says „deschidem” for the next day after a closure. Here the text is „următoarea zi obișnuită de program”, because the reopening day is unknown.
