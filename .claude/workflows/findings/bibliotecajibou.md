# bibliotecajibou

Biblioteca Orășenească Jibou (Sălaj). Existing website: https://jibouan.blogspot.com, a blog with the
library's activities. Read on 22 December 2026. Romanian only.

## Sources

- `robots.txt` of the blog allows everything except `/search` (labels, "older posts") and `/share-widget`. The feed `/feeds/posts/default?alt=json` is allowed and gives all 1,194 posts.
- Opening hours, address, registration, loans, reading room, computers and tariffs come from the library's 2025 regulations on the town hall's website (`primariajibou.ro`, "Informații de interes public"). They are scans; the values were checked against the page images.
- "Site-ul oficial" in the footer leads to that town hall page, because the blog presents itself as a personal blog and archive. The blog is linked next to it.

## Original menu and where each item went

The original is a blog: one column of posts and a sidebar, whose headings are used as the starting point here.

| On the blog | Here |
| --- | --- |
| Posts, newest first | Activități: 13 posts retold, linked to the originals; the one without photos is a line under the cards |
| Header text, "Despre noi" | Despre noi > Despre bibliotecă. The author's own books are not carried over |
| "Arhivă blog" | Activități > Arhivă blog: every year with its number of posts, linked to the blog |
| "Alte surse de informație on-line" | Despre noi > Alte surse de informație on-line |
| "Lista mea de bloguri" | Same page, second list |
| Label cloud (donations, autographs, local bibliography, origami) | Colecții and Activități > Un an la bibliotecă |
| Page view counter | Left out |

Sidebar entries not carried over: Casa de cultură Jibou, Curiozități sălăjene, Grupul școlar „Octavian Goga”,
Școala „Lucian Blaga”, wordsandphoto. The Petri Mór monograph is linked at mek.oszk.hu.

## Questions for the library

- Which hours apply? Monday to Friday 8–16, from the 2025 regulations, is used.
- Which address applies? Str. Firizei 4, building C1, Centrul Cultural și Educațional, is used.
- The figures 48,430 volumes and 25,000 loans a year are dated 2005. What are today's figures?
- The blog describes itself as an archive of the library's activities. "Activități" goes up to April 2024.
- What is charged for a lost book? Article 109 of the public services regulations (the value plus 1 to 5 times the price) is used.

- The library's own phone, e-mail and Facebook page? The town hall's registry is shown, labelled as such.
- Upcoming activities?
- Current number of volumes, online catalogue?
- Current team?
- Floor, entrance, step-free access, a photo of the entrance?
- Special hours for holidays? Legal holidays are counted as closed in "Deschis acum".

## For the next site

- Blogger photos: replace the size part of the address (`/s320/`) with `/s0/` for the original or `/w640/` for any width, so a linked photo can have a full `srcset` without a copy. See `src/components/Img.tsx`.
- Check whether a reposted text gives its original source at the end before dating its figures.
- Many posts show pupils. Photos of displays, shelves and book tables were enough.
- The logo was redrawn from the scanned letterhead as SVG (`public/logo.svg`).
- `openStatus` in `parts/dates.ts` ignores legal holidays. `src/lib/dates.ts` here handles them inside `hoursOn`.
