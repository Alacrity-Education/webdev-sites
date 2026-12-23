# armedica (sister site of bioanaliza)

Official website: https://armedicalaborator.ro/ (read 22 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Acreditari, Aparatura, Personal | `/acreditari`, `/aparatura`, `/personal` |
| Despre noi: Contacte utile (also under Contact) | `/contacte-utile`, once |
| Despre noi: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, an extract with a link to the full text |
| Analize | `/analize` |
| Analize: Pregatire pentru recoltare; Reguli privind recoltarea probelor biologice | `/pregatire`; `/reguli-recoltare` |
| Rezultate | `/rezultate`, which opens the official login page |
| Chestionare: Evaluari, medici, pacienti | `/chestionar#evaluari`, `#medici`, `#pacienti`; the forms open on the official site |
| Contact | `/contact`, plus `/puncte-de-recoltare` |
| Cabinete | `/cabinete` |
| Footer: Politica de confidentialitate, Politica cookies | links in the footer |

## Questions on the pages still to be filled

- The accreditation certificate, its date and its validity?
- Which tests are covered by the health insurance house now, and which papers are needed?
- The hours of the practices, and at which address does each one work?
- Prices?

## Choices to check

- For sampling and results, Monday to Friday is taken from the general hours.
- Which booking hours and specialities apply? Those of the Contact and Cabinete pages are shown, and the photo of the sign is cropped above that part.
- Which mobile number belongs to which psychologist? Both are shown together.
- Photos here name no address.
- The county insurance house and the insured-status check are linked through cnas.ro; the consumer authority through anpc.ro.
- Names of people and devices are written as published. Test names have diacritics here.

## What differs from the model in the code

- `hero.image` in `home.json` shows a photo, at most at its own size, in place of the drawing.
- `practices.json` and the `practices` block (`"short": true` for the front page) list medical practices.
- `preparation` takes `"file"`, so a site can have two pages of rules (`preparation.json`, `sampling.json`).
- A test can have `time` (release time); a point can have `mobile`; a device needs no description.
- The three photos are changed copies: cropped inside the drawn frame of the originals (`images/image4.png`, `image5.png`, `image1.png`). The logo was traced from the header picture.
- The menu is a bar from 1200 px.
- Fixed in the shared code after the check, worth copying to the sisters: `.rows` list items wrap their text in a `span` (a link inside a sentence was pushed to the right edge), week days stay on one line, the logo is 8rem wide below 22rem.
