# tahimed (from the shared laboratory model)

Official website: https://tahimed.ro/ (read 22 December 2026, Romanian only).

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Despre noi | `/despre-noi` |
| Despre noi: Aparatura | `/aparatura` |
| Despre noi: Colectiv | `/despre-noi#colectiv` |
| Top line: Acreditari | `/acreditari`, in the group "Despre noi", with links to both PDFs |
| Top line: Drepturile si obligatiile pacientilor | `/drepturile-pacientilor`, with a link to the full text |
| Top line: Contacte utile | `/contacte-utile` |
| Analize | `/analize` |
| Rezultate | `/rezultate`; both buttons open the official "Rezultate" page, which holds the two login forms |
| Chestionare: Evaluari, Pacienti, Medici | `/chestionare#evaluari`, `#pacienti`, `#medici`; all open on the official site |
| Contact | `/contact` |
| Cabinete medicale | `/cabinete-medicale` |
| Footer: Politica de confidentialitate, Politica cookies | external links in the footer |

## Questions for the laboratory

- Which accreditation certificate is in force?
- Which tests are covered by the health insurance house, and which papers are needed?
- What are the prices for tests on request?
- When are results ready, and where does a patient get the code?
- What are the names and functions of the laboratory staff?
- What are the weekend and holiday hours, and which entrance does the laboratory use?
- Which phone number does the family practice use?

## Choices to check

- Family practice: 0257 252 833 (contact page `?menu=8`, also the laboratory's fax) and 0257 257 833 (presentation `?menu=7`) are both shown with their page.
- The links to the county insurance house and the insured-status check follow the pattern of the sister sites and were not opened.
- The list of tests has 162 rows.
- The course for new fathers is listed without the number of days off, because that is set by law and can change.
- The certificate is linked as a PDF, not shown as a picture: it forbids partial reproduction.
- The e-mail address comes from the privacy and cookies pages.
- The link to the official site opens its contact page. Facts from "Despre noi" name the page without a link.
- cnas.ro and anpc.gov.ro are not read (robots.txt, 403): open these two links by hand.

## For the next site

- Results links: open them as a visitor does. The address in a login form's `action` only takes the submitted form; link to the page that shows the form.
- `lab.json` has `contact.fax` and `practice` (two phones and the week, drawn by `practiceWeek`); `{{practice.tel}}` is worked out like `{{contact.tel}}`.
- `Contact.tsx` shows the week tables, `Visit.tsx` the hours with the days under them, `cards` in `Simple.tsx` two equal choices.
- The microscope's table runs across the whole screen: a very wide `rect`, `overflow: visible` on the drawing and `overflow: hidden` on `.hero`.
- Small logo: straight letters are quicker to draw from coordinates than to trace; only the emblem needs `potrace`.
