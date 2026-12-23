# bibliotecasacueni

Biblioteca Orășenească Săcueni / Székelyhídi Városi Könyvtár (Bihor). Existing website:
https://bibliotecasacueni.blogspot.com, a blog. Read on 22 December 2026. Romanian and Hungarian,
because the library writes most posts in both languages.

## Sources

- `robots.txt` allows everything except `/search` (labels, blog search, "older posts") and `/share-widget`. The feed `/feeds/posts/default?alt=json` gives all 293 posts.
- Second blog of the library: https://ofertebibliotecasacueni.blogspot.com, 34 posts, 2015 to November 2021.
- The TOP 10 lists, hours and e-mail address are in pictures (posters, a photo of the door). They were read from the images.

## Original menu and where each item went

| On the blog | Here |
| --- | --- |
| Pagina de pornire (feed of posts) | Pagina de pornire: the six newest posts, right after the photo. All of 2026: Noutăți |
| Parteneri | Parteneri |
| Side panel "Ofertă de cărți" | Group "Ofertă de cărți": TOP 10, Cărți noi, Ce găsiți la raft, Recomandări de lectură, and the second blog as an external link |
| Side panel "Arhivați" | Noutăți > Arhivă: every post by year, each linked to the blog |
| "Etichete": Cititori, expozitie, fotografie, TOP 10 | Labels on the news cards (Cititori, Expoziție, Concurs, Eveniment, Cărți noi); Pentru cititori; Un an la bibliotecă > Expoziții (with the photo exhibition of 2021); TOP 10 |
| Translate widget | The Romanian and Hungarian versions, with a switch that keeps the page |
| Profile, page counter, blog search, "Raportați un abuz" | Left out |

New pages made from facts scattered in posts: Despre bibliotecă, Pentru cititori, Un an la bibliotecă, Program și contact.

## Questions for the library

- Which hours apply? 8–16 on working days is shown, with its year.
- When was the return to the theatre? The site says June 2021.
- In which year did the library receive the Library of the year title? The library's own post is used (received in 2011 for 2010).
- Street address, map, phone, Facebook page, holiday hours, step-free access?
- Are the hours and the e-mail address of the photo contest poster current?
- Joining: documents, minimum age, fee, number of books, loan period, extension?
- How to book a class visit and the group size?
- Upcoming activities?
- Online catalogue, number of books and readers, current team?
- Full list of partners and projects?

The address on Str. Stadionului in the 2024 post about the reading marathon describes the organiser, the Harghita county library.

## For the next site

- With a second language under `/hu`, `parts/SiteMenu.tsx` marks the home page as current on every Hungarian page. A home page must match exactly: see `isHome` in `src/components/SiteMenu.tsx`.
- The phone menu's focus ring cut into the words. Give the buttons side padding and the same negative margin (`globals.css`).
- `keepDates()` in `src/lib/i18n.ts` keeps "8 septembrie" and "május 29" on one line.
- Two languages on the plain-CSS kit: `src/components/Document.tsx` (one root layout per language), `src/components/views.tsx` (the routes of both languages are four lines each), `src/lib/i18n.ts` (fixed words), `getPairs()` in `src/data/index.ts` (language switch, checked at build time).
- Blogger photos have two address forms: `/s0/name.jpg` and `...=s0`. Both accept a width and WebP: `/w700-rw/` and `=w700-rw`. See `src/components/Img.tsx`.
- Check photos of displays at full size, not as thumbnails: children's drawings, loan records and labels under frames can carry names.
- The logo was traced from a 2022 poster, one colour at a time, with `potrace`.
- Check that the preview port is free before testing: `serve.mjs` stops silently when it is taken, and the tests then run on another site.
