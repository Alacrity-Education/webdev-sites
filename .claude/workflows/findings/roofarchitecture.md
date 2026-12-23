# roofarchitecture

Roof Architecture, architecture and urban planning office, Bucharest.
Source: https://roofarchitecture.ro/.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi | `/despre-noi` |
| Servicii | `/servicii`, one section for each of the seven service groups |
| Proiecte | `/proiecte`, first item of the dropdown |
| Proiecte, the nine categories at the top of the page | the other items of the dropdown, `/proiecte#<category>`, same order |
| a project page | `/proiecte/<project>` |
| Contact | `/contact`, the highlighted button |
| the quick contact form | a link from `/contact` to the form on the official site |

All 42 works are listed. 30 have a page with pictures; the other 12 stand under "Alte lucrări" in their category.

## Open placeholders

- Office hours and CUI (`/contact`).
- Year and area of each project (project pages).

## Questions for the office

- Which opening hours apply, and is a visit by appointment only?
- Year, area, stage and a short description of each project? Which ones are built?
- Which pictures may be shown for the works under "Alte lucrări"?
- Current university positions and studies of the two architects?
- Photographs of finished works, and a vector file of the logo?
- Is there a general e-mail address for the office?

## Choices

- Colours and first screen come from the mark: a black corner over a red square. On the home page a photo of the house in Jilava takes the place of the square. The mark is redrawn as SVG in `src/components/Mark.tsx`.
- Texts are the office's, with diacritics added and shortened. The permits are named by type of utility instead of by supplier.
- Each card and project page says whether its pictures are renders, photographs or a plan, because most works are shown as renders.
- The panel with the nine categories runs down its columns, like the footer.
- "Regim de înălțime" spells out the abbreviation in the title (P+1+M: parter, etaj și mansardă).
- The university positions carry the year 2012.
- All photos are linked; the only pictures in git are the icon and the share image, both drawn here.

## For the next site

- Pictures of 640 px carry a first screen if they stand in a frame about 740 px wide, not across the page.
- `src/components/Photos.tsx` limits each picture to 1.2 times its own width (`--w`), so small files are not blown up when a project has only one.
- A portfolio of about 40 works fits one page with a section for each category; the dropdown links to the sections.
