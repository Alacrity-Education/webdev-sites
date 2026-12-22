# cmrconstanta (www.cmr-ct.ro), December 2026

County college of physicians, Constanța. Romanian only. Own components and plain CSS, JSON content
(architecture from `site/romalimenta`).

## Original menu and where it went

| Original | Here |
| --- | --- |
| Avizari – Acreditari and its 9 pages | `/avizari-acreditari` and one page each, same order; `/formulare` added (forms were in the sidebar) |
| Concursuri (no content) | `/noutati/concursuri`, filled from the job posts under Anunturi |
| Contact | `/contact`, with the address and hours from the sidebar, institutions and universities |
| Despre CMR-CT: Cine suntem, Activitati, Despre CMR, Istoric | `/despre`, one section each |
| Despre CMR-CT: Statutul, Codul deontologic, Regulamente | `/despre/statut-cod-regulamente` |
| Despre CMR-CT: Sediul | `/contact#sediu` |
| EMC: Decizia 12/2018, furnizori, publicatii; "DE EVITAT" (no content) | `/emc` sections; the empty page is left out |
| Legislatie, 13 lists | `/legislatie` with the current acts; 12 lists linked on the official site; "Propuneri legislative" has no content and is left out |
| Organigrama | `/organigrama`, `/organigrama/departamente`, `/organigrama/comisii-de-specialitate` |
| Second bar: Noutati, In atentia, Anunturi, Important | `/noutati`: notices still valid, then news |
| Second bar: Manifestari Medicale | `/emc/cursuri` |
| Second bar: both Alegeri | `/noutati/adunari-si-alegeri` |
| Second bar: Secretariat; search | `/contact#program`; `/noutati/arhiva` lists all 186 posts with a filter |
| New | "Pentru pacienți" button: `/pacienti`, `/pacienti/plangere` |

## Placeholders

Payment of the registration fees by bank, payment reference and fiscal code, fee of the current professional certificate,
minimum malpractice cover, own courses in 2027, accredited EMC providers, assembly of 2027 and resolutions of 2025 and 2026,
founding year of the county college, consolidated Statute, organisation regulation, local details for filing a complaint,
winter holiday hours 2026-2027.

## Facts and choices

- Complaints follow the Statute as amended on 27 March 2026 (Monitorul Oficial 275/2026), not the older post with the 2022 text.
- Discipline commission: minutes of 10 October 2023 (a draw decided the ninth member), not the list ordered by votes.
- Auditors: the 2024 result names one person, the page from 2017 names three. Both are shown with their dates.
- Office hours are not shown as valid between 24 December and 8 January: the college closed in that period the year before.
- E-mail: the address in the current sidebar and on the 2026 letters.
- ExpertRARE course: the post says until November 2027, the crediting letter covers 16.11.2026 to 25.01.2027. Both are on the page.
- No photos: none shows this college. The drawing on the home page is built from the gull and the wave of the logo.

## For the next site

- `EventList.tsx`: events with start and end move from "next" to "past" in the browser. Before JavaScript runs, the page
  shows the state of the checked date in `content/globals/office.json`.
- `OfficeHours.tsx`: two desks in one table, with a period in which the hours are not confirmed.
- `Accounts.tsx`: IBANs in groups of four, with a button that copies them without spaces.
- `ArchiveList.tsx`: a filterable list of every post, made from the WordPress API. It replaces the site search.
- The WordPress API gives `modified` for every page: a good way to show how recent each fact is.
- In a GIF logo of 1000 px or more, tracing one mask per colour gives clean shapes that can also be used in a drawing.
