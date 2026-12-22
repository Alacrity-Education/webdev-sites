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

## Where sources differ

- Hours: older posts give 8–18 (2016) and split hours (2014). The 2025 regulations give Monday to Friday 8–16, used here.
- Address: an older text places the library in the Casa de Cultură. The 2025 letterhead gives Str. Firizei 4, building C1, Centrul Cultural și Educațional, used here.
- The figures 48,430 volumes and 25,000 loans a year appear in a 2009 post, but that text was printed in a book from 2005, so they are dated 2005.
- The blog describes itself as an archive of the library's activities for 1996-2024. Its posts from 2025 and 2026 are the author's own (books, a local anniversary), so "Activități" ends in April 2024.
- Lost books: article 95 of the public services regulations mentions only the value, article 109 adds 1 to 5 times that price. The more specific article 109 is used.

## Open placeholders

- The library's own phone, e-mail and Facebook page (the town hall's registry is shown, labelled as such). A 2020 post mentions contact through Facebook, without an address.
- Upcoming activities.
- Current number of volumes, online catalogue.
- Current team.
- Floor, entrance, step-free access, a photo of the entrance.
- Special hours for holidays. Legal holidays are counted as closed in "Deschis acum".

## For the next site

- Blogger photos: replace the size part of the address (`/s320/`) with `/s0/` for the original or `/w640/` for any width, so a linked photo can have a full `srcset` without a copy. See `src/components/Img.tsx`.
- Check whether a reposted text gives its original source at the end before dating its figures.
- Many posts show pupils. Photos of displays, shelves and book tables were enough.
- The logo exists only in the scanned letterhead, at about 180 px. It was redrawn as SVG (`public/logo.svg`).
- `openStatus` in `parts/dates.ts` ignores legal holidays. `src/lib/dates.ts` here handles them inside `hoursOn`.
