# agimed (sister of bioanaliza, in three languages)

Official website: https://agimed.ro/ (read 22 December 2026; Romanian, Hungarian and English; no robots.txt; a general copyright line in the footer).

## Original menu and where each item went

The original has five items, and a second row that depends on the open page. Those second rows became the dropdowns.

| Original | Here (Romanian address) |
| --- | --- |
| Despre noi | `/despre-noi` |
| Second row: Acreditări, Drepturile și obligațiile pacienților, Contacte utile | `/acreditari`, `/drepturile-pacientilor` (Romanian only, as in the original), `/contacte-utile` |
| Lista analize, and its eight groups | `/analize`, `#hematologie` … `#vitamine` |
| Parerea dv. | `/parerea-dumneavoastra` |
| Second row: Chestionar de satisfacție, Statistică chestionare | `/parerea-dumneavoastra#chestionar`; the form and the statistics open on the official site |
| Rezultate | `/rezultate`, which links to the official page with the two logins |
| Contact | `/contact`, with all three places; the form opens on the official site |
| Flags RO, HU, EN | language switch, leads to the same page |
| Facebook, Politica Cookies, Politica de confidențialitate | links in the footer |

## Open placeholders

- The accreditation certificate in force. The published one has the expiry date 19 June 2026.
- Fântânele: days, hours, phone for appointments.
- Prices, preparation before each test, how long results take, where patients get their code.
- Dates for the opening hours and for the list of tests; since when and until when Sângeorgiu de Pădure is suspended.

## Choices to check

- Fântânele: number 168 A in Romanian and Hungarian, 168 in English. 168 A is used. The contact page says so in its source line.
- Street: "Câmpu Sărat" on the page about the laboratory, "Câmpul Sărat" on the certificate's annex and the English contact page. The first is used.
- Insurance marks: 70 tests in the Romanian list, 73 in the other two (rows 17, 59 and 103 differ). The Romanian list is used in all languages.
- Standard: the opinion page cites SR EN ISO 15189:2013, the certificate 15189:2023. The certificate is used.
- Test names: only spelling and missing diacritics were corrected, also in Hungarian and English. Five English names were set right after the Romanian ones: Lipase, Lead, ASLO quantitative, CRP semi-quantitative and quantitative.
- CA 19-9 is "tub digestiv" in Romanian and "pancreas" in the other two; both are kept as published.
- No "open now": the hours carry no date.
- Under "Contacte utile", RENAR, the Mureș insurance house and the insurance check lead to their current addresses. The consumer protection site could not be checked by a script.
- The certificate names a registered seat different from the laboratory's address. It is not shown.

## For other sisters: several languages

- Share images: `public/share-ro.png`, `share-hu.png`, `share-en.png`. The first one was a screenshot of an inner page, because React put the page back after the script had replaced it. Take such pictures with JavaScript off, and look at the file.
- `src/i18n.ts` has the languages, one address table and the words of the components. `src/components/Shell.tsx` is the document; each root layout calls it with its language.
- Content files keep the translations together: `{"ro": …, "hu": …, "en": …}` anywhere in a page or global. `"@contact#sovata"` is a link to that page in the same language.
- The 404 page is `src/app/global-not-found.tsx`, with `experimental.globalNotFound` in `next.config.js`.
- Removed from the model: departments, staff, equipment, preparation, hours tables, drawings.
- React keys made from Markdown text show up in the built pages as `](`. Use the index as key.
