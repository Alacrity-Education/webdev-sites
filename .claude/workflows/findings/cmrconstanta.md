# cmrconstanta (www.cmr-ct.ro), December 2026

County college of physicians, Constanța. Romanian only. Own components and plain CSS, JSON content
(architecture from `site/romalimenta`).

## Original menu and where it went

| Original | Here |
| --- | --- |
| Avizari – Acreditari and its 9 pages | `/avizari-acreditari` and one page each, same order; `/formulare` added (forms were in the sidebar) |
| Concursuri | `/noutati/concursuri`, filled from the job posts under Anunturi |
| Contact | `/contact`, with the address and hours from the sidebar, institutions and universities |
| Despre CMR-CT: Cine suntem, Activitati, Despre CMR, Istoric | `/despre`, one section each |
| Despre CMR-CT: Statutul, Codul deontologic, Regulamente | `/despre/statut-cod-regulamente` |
| Despre CMR-CT: Sediul | `/contact#sediu` |
| EMC: Decizia 12/2018, furnizori, publicatii | `/emc` sections |
| Legislatie, 13 lists | `/legislatie` with the current acts; 12 lists linked on the official site |
| Organigrama | `/organigrama`, `/organigrama/departamente`, `/organigrama/comisii-de-specialitate` |
| Second bar: Noutati, In atentia, Anunturi, Important | `/noutati`: notices still valid, then news |
| Second bar: Manifestari Medicale | `/emc/cursuri` |
| Second bar: both Alegeri | `/noutati/adunari-si-alegeri` |
| Second bar: Secretariat; search | `/contact#program`; `/noutati/arhiva` lists all 186 posts with a filter |
| New | "Pentru pacienți" button: `/pacienti`, `/pacienti/plangere` |

## Questions for the college

Payment of the registration fees by bank, payment reference and fiscal code, fee of the current professional certificate,
minimum malpractice cover, own courses in 2027, accredited EMC providers, assembly of 2027 and resolutions of 2025 and 2026,
founding year of the county college, consolidated Statute, organisation regulation, local details for filing a complaint,
winter holiday hours 2026-2027?

- Who are the auditors now? Both lists are shown with their dates.
- Are the office hours valid between 24 December and 8 January? They are not shown as valid then.
- Until when does the ExpertRARE course run: November 2027, or 16.11.2026 to 25.01.2027? Both are on the page.

## Facts and choices

- Complaints follow the Statute as amended on 27 March 2026 (Monitorul Oficial 275/2026).
- Discipline commission: from the minutes of 10 October 2023.
- E-mail: the address in the current sidebar and on the 2026 letters.
- No photos. The drawing on the home page is built from the gull and the wave of the logo.

## For the next site

- `EventList.tsx`: events with start and end move from "next" to "past" in the browser. Before JavaScript runs, the page
  shows the state of the checked date in `content/globals/office.json`.
- `OfficeHours.tsx`: two desks in one table, with a period in which the hours are not confirmed.
- `Accounts.tsx`: IBANs in groups of four, with a button that copies them without spaces.
- `ArchiveList.tsx`: a filterable list of every post, made from the WordPress API. It replaces the site search.
- In a GIF logo of 1000 px or more, tracing one mask per colour gives clean shapes that can also be used in a drawing.
