# asixdesign (Asix Design SRL, architectural office, Bucharest)

Official site: https://asixdesign.ro/, read on 22 December 2026. English, no second language. Red and
grey from the logo, Source Sans 3. The first screen repeats the logo: red triangle, gap, a photograph
with a slanted top.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Who we are > General information | `/who-we-are#general-information` |
| Who we are > Office profile | `/who-we-are#office-profile` (services, fields of work, mission, values) |
| Who we are > Team | `/who-we-are#team` (composition only, no names) |
| Our Projects > Projects info | `/projects`, as "All projects". The page itself shows no project list at the date of reading; see the placeholders |
| Our Projects > Projects by Categories > 9 categories | `/projects#health` and so on, same names and order |
| Contact | `/contact` |

The tree comes from the trail ("Home / Who we are / ...") on the inner pages and from the site's older menu.
Six projects with several pictures have a page under `/projects/`. The others open large on `/projects`.

## Placeholders

- Year, area and client of each project; project names for the pictures under Residential, Education,
  Office buildings, Monuments Restoration and Urbanism.
- Names and current members of the team; opening hours; certificates in force.

## Choices

- Only what the official site shows today is used. Older copies of its pages hold a dated project list and
  figures per project: ask the office before adding them.
- "Propunere" in the captions of the official home page is kept as "proposal"; feasibility studies are named as such.
- The fax number appears in three forms; the complete one is used.
- The address is shown as published (Bucharest 3, postal code 024043). The office should confirm the sector.
- A mobile number on the company data page is left out; the landline is on every page.
- One residential rendering with another company's mark is left out.
- The Romanian Academy stands on the official home page and in no category, so it opens `/projects`.

## For the next site

- `src/components/Wall.tsx`: pictures in rows of equal height, uncut, never larger than the file. Items
  either link to a page or open in a dialog. Set `--h` so that the rows come out full.
- `crop` in a media file hides black side bars of a linked picture with CSS, without a changed copy.
- Copies in `public/images/` are smaller versions of pictures of about 1 MB and more.

## Final check

- Source lines, reading dates and remarks about what is or is not published were taken off the pages. Where a detail is old or missing, the page only asks visitors to phone. The sources and open questions are in this file.
