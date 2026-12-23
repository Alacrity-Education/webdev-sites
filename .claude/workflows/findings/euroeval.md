# euroeval (EUROEVAL SRL, property and business valuers, Cluj-Napoca)

Official site: https://euroeval.ro/, read on 23 December 2026. Romanian, no second language. Brick red
and black from the "eev" mark, Archivo with its width axis. The first screen is the mark itself, read
letter by letter: "Experiența în Estimarea Valorii", the firm's own explanation of EEV.

## Original menu and where each item went

| Original (flat, eight items) | Here (seven items) |
| --- | --- |
| Despre noi | `/#despre-noi`; the original item is the front page itself |
| Competente | `/competente` |
| Echipa | `/echipa` |
| Contact | `/contact` |
| AQ Calitate, Afilieri | `/calitate-si-afilieri` |
| EEV(TM) | `/#eev`, the first screen of the home page |
| Procedura | `/procedura` |

## Sources

- The front page: services, fields of valuation (EPI, EBM, EI), memberships, standards, quality, team work.
- The August and September 2019 versions of the firm's own inner pages, from the Internet Archive: contact details, company
  data, the list of purposes, external collaborators, suggestions, the eight steps. Each use carries that date and
  a request to confirm where a customer would act on it.
- The pages say "Date publicate de firmă în 2019" beside everything from those versions, also in the footer, and "din 2018"
  beside memberships and quality, after the years on the front page.
- The front page carries a standard copyright line.

## Placeholders

- To confirm: phone, e-mail and address.
- Opening hours; fees, delivery times and the documents a customer has to bring.
- Names, specialisations and card numbers of the current valuers.
- Dedicated address for suggestions and complaints.
- Certificates in force: ANEVAR corporate membership, ISO 9001, professional insurance.

## Choices

- The office is published as "bl. L2" and the registered office as "104/L1/14". Both are shown as published.
- The front page says "Experiența în Estimarea Valorii", the older EEV picture "Experiența Estimării Valorii".
  The front page is followed.
- The grouping of the 16 purposes under six headings is ours; the items keep the firm's wording, with diacritics added.
- What to say when asking for an offer (what, for what purpose, for whom) is our wording.
- Certificate numbers and the separate address for complaints from 2019 are left out; the complaints row says so.

## For the next site

- Internet Archive copies: list all versions first (`/cdx/search/cdx?url=<page>`) and take the last one that answered 200.
  The first draft here cited copies a year older than the newest; the text happened to be identical.
- Two menu items that lead to sections of the home page were both marked as current there. Here a `#section` link never
  marks an item (`SiteMenu.tsx`).
- `src/components/Logo.tsx`: a mark redrawn by hand from a 1071 px picture. Fitting curves between corners named by
  hand (contour from matplotlib, least squares per segment) gave clean outlines; `potrace` rounded the corners.
- `src/blocks/Section.tsx` takes `missing` and `source`, so every block can carry its placeholders and its source.

## Final check

- Working notes were taken off the pages; the years of the texts stay on them.
