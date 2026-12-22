# bibliotecasacueni

Biblioteca Orășenească Săcueni / Székelyhídi Városi Könyvtár (Bihor). Existing website:
https://bibliotecasacueni.blogspot.com, a blog. Read on 22 December 2026. Romanian and Hungarian,
because the library writes most posts in both languages.

## Sources

- `robots.txt` allows everything except `/search` (labels, blog search, "older posts") and `/share-widget`. The feed `/feeds/posts/default?alt=json` gives all 293 posts.
- Second blog of the library: https://ofertebibliotecasacueni.blogspot.com, 34 posts, 2015 to November 2021.
- The TOP 10 lists, hours and e-mail address are only in pictures (posters, a photo of the door). They were read from the images.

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

## Where sources differ

- Hours: 8–16 on working days, on the door (2021) and in a post of 25 October 2022. This is the most recent statement, shown with its year. The holiday notices are all from 2021 and are not shown.
- Return to the theatre: 4 June 2021 in one post, "the second week of June" in another. The site says June 2021.
- Library of the year: a 2015 article says 2010; the library's own post of 2018 says it received the trophy and title in 2011 for its work in 2010. The library's version is used.
- A 2024 post about the reading marathon gives an address on Str. Stadionului. The text describes the organiser, the Harghita county library, so it is not used as this library's address.

## Open placeholders

- Street address, map, phone, Facebook page, holiday hours, step-free access.
- Confirmation of the hours and of the e-mail address (on the poster of the photo contest, post of 20 April 2021).
- Joining: documents, minimum age, fee, number of books, loan period, extension.
- How to book a class visit and the group size.
- Upcoming activities.
- Online catalogue, number of books and readers, current team.
- Full list of partners and projects.

## For the next site

- With a second language under `/hu`, `parts/SiteMenu.tsx` marks the home page as current on every Hungarian page. A home page must match exactly: see `isHome` in `src/components/SiteMenu.tsx`.
- The phone menu's focus ring cut into the words. Give the buttons side padding and the same negative margin (`globals.css`).
- `keepDates()` in `src/lib/i18n.ts` keeps "8 septembrie" and "május 29" on one line.
- Two languages on the plain-CSS kit: `src/components/Document.tsx` (one root layout per language), `src/components/views.tsx` (the routes of both languages are four lines each), `src/lib/i18n.ts` (fixed words), `getPairs()` in `src/data/index.ts` (language switch, checked at build time).
- Blogger photos have two address forms: `/s0/name.jpg` and `...=s0`. Both accept a width and WebP: `/w700-rw/` and `=w700-rw`. See `src/components/Img.tsx`.
- Drawings on exhibition walls carry children's names. At full size they can be read, so check photos of displays at full size, not as thumbnails. Loan records and labels under frames too.
- The logo was traced from a 2022 poster, one colour at a time, with `potrace`.
- Check that the preview port is free before testing: `serve.mjs` stops silently when it is taken, and the tests then run on another site.
