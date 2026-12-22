# bioanaliza (model for private laboratories and clinics)

Official website: https://bioanalizavs.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

## How to make a sister site

1. Start clean: `scripts/webdev new <name>`, go to the folder it prints, then

       git fetch -q origin
       git rm -rq src content public
       git checkout origin/site/bioanaliza -- src content public postcss.config.js

   Without the first command the template's pages and Alacrity's content stay in the site. Read the laboratory's whole website before the next step.
2. Fill in `content/globals/lab.json`: names, town, official address, date read, colours, logo size, results services, collection points.
   - `contact.phone` is the only place for the main number; write it as published (`0…`, `40…`, `+40…`, `0040…`, mobile, `… int. 12`). One number in each field.
     Texts use `{{contact.phone}}` and `[{{contact.phone}}](tel:{{contact.tel}})`; `contact.tel` is worked out, never written. A point gets `phone` only if it has its own.
   - `official.form`: `true` only if the official contact page has a form. `contact.email` may be left out.
   - All ten colours in `theme` are needed. White text stands on `brand` and `deep`; `line` is also the colour of headings on `deep`.
3. Switches. `"departments": ["fizioterapie"]` keeps the physiotherapy page, menu group, questionnaire and texts. Without it (`[]`) all of them disappear;
   then delete `content/pages/fizioterapie.json` and the `fizioterapie` entries of `equipment.json`, `staff.json`, `questionnaires.json`, so none of Bioanaliza's data stays in the public branch.
   Another department works the same way: put its name in `departments`, and `"if": "<name>"` on its page, menu item, block, row or questionnaire.
   In a text: `{{#name}}with it{{/name}}`, `{{^name}}without it{{/name}}`. `mai-multe-puncte` is on by itself when there are two or more points.
4. Replace the other files in `content/globals/`. Delete a file the laboratory has no data for; never leave Bioanaliza's data in it.

   | File | If it is missing |
   | --- | --- |
   | `equipment.json`, `staff.json` | section, page, menu item and links disappear |
   | `questionnaires.json` | the section disappears; delete the "Evaluări" block in `chestionar.json` too, then page and menu group go |
   | `accreditation.json` | page and menu item disappear |
   | `tests.json` | `/analize` shows "De completat" with the phone; the front page section disappears |
   | `preparation.json` or its `rules` | `/pregatire` shows "De completat" with the phone |
   | `results` in `lab.json` | `/rezultate` shows "De completat" with the phone |
   | prices and `noPrices` in `tests.json` | "De completat: prețurile" under the list |
5. Rewrite every file in `content/pages/`: texts, `meta`, source links. Delete pages the laboratory has no text for; menu items and buttons to them disappear by themselves, and links inside texts become plain words.
   Look at sentences that are true only for Bioanaliza: "Laborator din 2001", "48 de ore", the notes in `home.json`, `contact.json`, `puncte-de-recoltare.json`, `rezultate.json`, the legal text in `drepturile-pacientilor.json`.
6. Choose the drawing in `home.json`: `"drawing": "tubes"`, `"microscope"` or `"drop"`. Bioanaliza has the tubes; agree with the other sisters so that neighbours differ. Colours follow `theme`.
7. Rewrite `header.json` (the laboratory's own menu, its order and labels) and `footer.json` (legal links).
8. Replace every file in `public/` (`logo.svg`, `logo-alb.svg` for the dark footer, `favicon.svg`, `og.png`, `images/`) and in `content/media/`. Remove the `image` fields that point to photos you do not have.
9. Typeface, if wanted: `src/app/layout.tsx`. The menu is a bar from 1400 px; change that in `site-menu.css` and `globals.css` if yours is shorter.
10. `scripts/webdev build`, then serve `out` and run the tools from the newest `origin/main`: `crawl.mjs` (the build does not check links), `contrast.mjs`, `menu-test.mjs`. Look at the front page, `/contact` and `/puncte-de-recoltare` at 1440 and 375 px.
11. Search for what is left of Bioanaliza. Nothing may be printed, except a results service that is really yours too:

        grep -rnilE 'bioanaliz|vaslui|republicii|(nr|bl)\. 321|ap\. 19|311 ?864|smartlabs|LM 324|carjan|campanu|coropceanu|mihalcea|iordachi|buruiana|bezerghian|adochitei|46\.6311|27\.7287' content src public out
        ls public public/images content/media     # every picture must be yours: grep cannot read them

    Without physiotherapy also `grep -rnilE 'fizio|kineto' out --include='*.html'`. Only `/drepturile-pacientilor` may appear: the law itself names it as a right.
    The list was tried once with a made-up laboratory (no physiotherapy, three points, no equipment, staff, accreditation, questionnaires or rules).

**Notes on the content files**

- An unknown `{{name}}` stops the build. Lists work: `{{points.0.address.0}}`. `{{points.0.services.1.time}}` (in `rezultate.json`) needs a `time`: with week hours, write the sentence yourself.
- Hours published without days: `"time": "7:30–9:30"`. With days: `"hours": {"week": [["07:00","15:00"], …7 entries, null = closed], "special": {"periods": []}, "holidays": "ask"}`, which adds the week table, the mark for today and "open now". `"unknown": [5, 6]` marks days the laboratory says nothing about, so they are never called closed.
- Several points: all are shown on the front page, on the contact page and in the footer (there the first four and a link). `lat` and `lng` may be left out: directions then go by address and there is no map button.
- Several results services: `"results": [{"id": "a", "label": "…", "url": "…"}, {"id": "b", …}]`; in `rezultate.json` give an audience `"service": "b"`. Without `service` it gets the first. Always the public login page, never a form here.
- Prices: `"price": "25 lei"` on a test and `"pricesFrom": "1 martie 2026"` in the file. Leave out `noPrices` then.
- Preparation rules: `"rules": [{"title": "…", "items": ["…"]}]` and `"source"`.
- The search knows that "sânge" also means "sanguin", "hemo-", "seric" and "-emie" (`src/utilities/text.ts`).
- The list of insured persons' rights is legal text that laboratories often publish. Check that this one does, and compare it line by line.
- The staff photo and the equipment picture of Bioanaliza have their contrast restored, so they are copies (originals: `images/personal_backup.png` and `images/instruments_lab_backup.png` on the official site). The logo was redrawn from the header picture.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Acreditari, Aparatura, Personal | `/acreditari`, `/aparatura`, `/personal` |
| Despre noi: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, with a link to the full text |
| Despre noi: Confidentialitatea datelor personale | `/confidentialitate`, a summary with a link to the full text |
| Analize medicale | `/analize`, plus `/pregatire` |
| Rezultate | `/rezultate` |
| Chestionar de satisfactie: medici, pacienti | `/chestionar#medici`, `#pacienti`; the forms open on the official site |
| Chestionar de satisfactie: Evaluari 2016, Evaluari | `/chestionar#evaluari` |
| Contact | `/contact`, plus `/puncte-de-recoltare` |
| Cabinet fizioterapie: Despre noi, Personal, Aparatura, Chestionar, Servicii efectuate, Contact | sections of `/fizioterapie` |
| Cabinet fizioterapie: Drepturi, Confidentialitate | the laboratory's pages, same text |
| Footer: Politica de confidentialitate, Politica cookies | links in the footer |

## Open placeholders

- The days on which the hours apply, and the hours of the physiotherapy practice.
- Preparation rules.
- The accreditation certificate in force. The published one was valid until 16 December 2021.
- Which tests are covered by the health insurance house, and the papers needed.
- The exact address: "nr. 321" on the contact page, "bl. 321, parter" on the certificate.
- Prices are not published; the page says so.

## Choices to check

- Turbi Quick 972 appears twice in the official equipment list and once here.
- The asterisk on the two blood group tests has no explanation on the official page; it is kept with a note.
- Names of people are written as published, without added diacritics.
- The rights page is an extract: the opening paragraph is shortened, and the last section lists what is only on the official page.
