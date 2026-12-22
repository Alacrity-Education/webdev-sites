# ansamblulporumbescu

Ansamblul Artistic „Ciprian Porumbescu”, Suceava. Official site: https://ansamblulciprianporumbescu.ro.
Parent institution, with the current announcements: https://centrulculturalbucovina.ro. Read on 22 December 2026.
`robots.txt` on both allows reading.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi | `/despre-noi`: the manager's message (one sentence, with its date), the history as a timeline, the four quotes shortened |
| Artiști > Orchestră | `/orchestra`, plus one page per vocal soloist under `/orchestra/<name>` |
| Artiști > Compartiment balet | `/compartiment-balet` |
| Artiști > Teatru de păpuși | `/teatru-de-papusi` |
| Discografie, with 6 albums | `/discografie`, one page per album with a player |
| Evenimente | `/evenimente`, one section per event |
| Galerie > Foto, with 12 sets | `/foto`, a selection from each set and a link to the whole set |
| Galerie > Video | The YouTube channel of Centrul Cultural „Bucovina”, marked as external |
| Galerie > Ansamblul printre amintiri | `/foto#printre-amintiri`: the ensemble's own archive photos and posters |
| Contact | `/contact` |

## Open placeholders

- The ensemble's current director or artistic lead.
- Current members: names and photos are those published in 2020.
- Puppet theatre: show titles, ages, schedule, bookings.
- Upcoming shows, tickets, and a contact person for invitations.
- Dates, places and photos for Paștele în Bucovina, Întâlniri bucovinene, Crăciun în Bucovina, Festivalul „Obiceiuri de iarnă”.
- Track list of the second CD of the 2009 album; year of „Varietăți muzicale”.
- Portraits of five earlier artists.

## Choices between sources

- Founding year: 1954 (history and anniversaries). A 1983 quote gives 1953; the page says so.
- Manager of Centrul Cultural „Bucovina”: Călin Brăteanu, from the parent site, October 2026.
- Leonard Raicu is listed with the instrumentalists, as clarinettist.
- Titles of the 2017 albums follow the printed sleeve, which has the diacritics. Track 19 of part I keeps the title of the recording.
- Sorin Filip: the biography says 11 albums, the list has 9; the page says both.
- Leave out: birth dates, family details, and the photos in which children can be recognised.

## For the next site

- Blocks are in `src/site/blocks.tsx`; `content/artists`, `content/albums` and `content/galleries` feed them.
- `Player.tsx` plays recordings from the organisation's own website. Keep `preload="none"`, so that nothing is downloaded before a visitor chooses a track.
- `GalleryGrid.tsx` is a photo grid with a `<dialog>` that shows the large copy, with arrow keys.
- WordPress keeps smaller copies next to each upload (`-585x390`, `-1024x683`, `-1920x1280`). Linking those avoided almost every committed photo. Check that a size exists before linking it.
- Two uploads in different months can share a file name (`2020/09/2-1.jpg`, `2020/12/2-1.jpg`). Match portraits by the whole path, then look at every face and name.
- `tools/crawl.mjs` asks for three linked photos at a time. To keep to one request per second, use a copy that asks for one at a time.
- For screenshots, answer photo requests from local copies (Playwright `route`), so tests do not load the source site.
- Put the word joiner (U+2060) only in visible text: inside a `[text](url)` address it breaks the link, and only `crawl.mjs` shows it.
- Read the crowd and the first row on stage at full size before using a photo: in small thumbnails, children in an audience or a guest group are easy to miss. One stage photo is kept as a cropped copy in `public/images/` for this reason, with the photographer named in the caption because the crop removes his mark.
- A sticky bar under the header needs the header's height as a variable (`--bar`), because the header is lower on phones.
