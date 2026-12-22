# tahimed (from the shared laboratory model)

Official website: https://tahimed.ro/ (read 22 December 2026, Romanian only, no robots.txt, a general copyright line in the footer).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Aparatura | `/aparatura` |
| Despre noi: Colectiv | `/despre-noi#colectiv`; the names are announced, not yet published |
| Top line: Acreditari | `/acreditari`, in the group "Despre noi", with links to both PDFs |
| Top line: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, with a link to the full text |
| Top line: Contacte utile | `/contacte-utile` |
| Analize | `/analize` |
| Rezultate | `/rezultate`; both buttons open the official "Rezultate" page, which holds the two login forms |
| Chestionare: Evaluari, Pacienti, Medici | `/chestionare#evaluari`, `#pacienti`, `#medici`; all open on the official site |
| Contact | `/contact` |
| Cabinete medicale | `/cabinete-medicale` |
| Footer: Politica de confidentialitate, Politica cookies | external links in the footer |

## Open placeholders

- The accreditation certificate in force. The published one, RENAR LM 980, expired on 5 February 2021.
- Which tests are covered by the health insurance house now, and the papers needed. The linked list is a PDF made in July 2018.
- Prices for tests on request.
- When results are ready, and where a patient gets the code.
- Names and functions in the laboratory.
- Hours of the family medicine practice, and whether it is at the same address.
- Weekend and holiday hours of the laboratory; whether the entrance is still bl. B, sc. E, ap. 1, as on the 2017 certificate.
- Current addresses of the Arad county insurance house and of the insured-status check.

## Choices to check

- Test names have diacritics added and spelling made uniform (Rujeolic, Borrelia burgdorferi, ANA Screen, Homocisteină, Glicemie, Sideremie). Sample notes stand under the name.
- The official list has 166 numbers; here are 162 rows. "Acid uric seric", "PSA" and FT4 are listed twice there and once here, and number 144 has no name.
- "ARN virus hepatita B" is kept as published.
- The course for new fathers is listed without the number of days off, because that is set by law and can change.
- The certificate is linked as a PDF, not shown as a picture: it forbids partial reproduction.
- The e-mail address is published only on the privacy and cookies pages.
- The link to the official site opens its contact page. Facts from "Despre noi" name the page without a link.
- cnas.ro and anpc.gov.ro were not read (robots.txt, 403): open these two links by hand before a presentation.

## For the next site

- Results links: open them as a visitor does. The address in a login form's `action` only takes the submitted form; link to the page that shows the form.
- `lab.json` has `contact.fax` and `practice.phone`; `{{practice.tel}}` is worked out like `{{contact.tel}}`.
- `Contact.tsx` shows the week tables, `Visit.tsx` the hours with the days under them, `cards` in `Simple.tsx` two equal choices.
- The microscope's table runs across the whole screen: a very wide `rect`, `overflow: visible` on the drawing and `overflow: hidden` on `.hero`.
- Small logo: straight letters are quicker to draw from coordinates than to trace; only the emblem needs `potrace`.
