# edgestudio

Edge Studio, architecture and urban planning, Bucharest.
Source: https://www.edge-studio.ro/ (read 22 December 2026). No robots.txt (404), no terms page; the footer has only a copyright line.

## Original menu and where each item went

- PROIECTE (group; breadcrumb page with all architecture projects): `/proiecte`, first item in the dropdown
  - arhitectura: `/proiecte/arhitectura`
    - locuinte, industrial, conversii – revitalizari, rezidential, public, birouri: `/proiecte/arhitectura/<category>`
  - design interior: `/proiecte/design-interior`
  - urbanism (no projects published): `/proiecte/urbanism`, with the planning services listed on the official home page and a placeholder for projects
  - concursuri: `/proiecte/concursuri`. The studio's list there shows only the Ploiești pavilion; the page of the Chișinău monument is in its own project archive (`?post_type=contests`) and opens normally
  - consultanta: `/proiecte/consultanta`
- ECHIPA: `/echipa`
- CONTACT: `/contact`, the highlighted button
- INFO, with presa and noutati: no content is published there on the reading date, so there is no page here
- English switch: the English version has no complete text, so the site is in Romanian only

Every project page links to its page on the official site. There, some addresses do not match the title
(`portfolio=imobil-birouri-piperacity` is the cognac factory, `portfolio=reconversie-fabrica-de-coniac` is Piperacity,
`design-interior` the treatment plant, `casa-vacanta` and `home-sweet-home` the fish farms). Go by the title.

## Open placeholders

- Phone number (footer and Contact), office hours, legal name and CUI.
- Urban planning projects.
- Presentations of Anca Romee and Georgiana Popa.
- Interior photos of the Huawei offices.

## Choices

- Texts are the studio's, with diacritics added and spelling corrected. People's names are kept as published ("Margulescu").
- Projects are from 2009 to 2014. Dated stages ("în construcție", "avizare") carry the year; Contact and Echipa ask visitors to check.
- Hotel "Vila 23" is listed by the studio under architecture and under interior design; both entries stay. 6.600 mp is the whole hotel.
- The second prize in Chișinău is the only award shown; it is on the studio's own page.
- The staircase on the first screen is the one in the Porcelanosa showroom: photo 03 of that project is the same picture.
- Left out: a photo of house SM with two people on the terrace, a street photo of house RM with a passer-by, the client logos, the year of birth of a team member.
- Copies in git: the staircase and the pictures of the Chișinău monument, because the originals are heavy and need smaller sizes. Everything else is linked.

## For the next site

- A group inside a dropdown needs its own indent in the phone list (`.sm-group > ul`), or the items after it look like part of it.
- Pictures with white margins need no cropped copy: `crop` in the media file names the part to show and `src/components/Picture.tsx` scales the linked file with CSS, also to a fixed ratio.
- `Photos.tsx` with `.photos` in `globals.css` sets pictures of any shape in rows of equal height, uncut (`flex: var(--r) 1 calc(var(--r) * var(--h))`).
- `src/data` sorts ids as text. Use ids of equal length (101, 102, …).
