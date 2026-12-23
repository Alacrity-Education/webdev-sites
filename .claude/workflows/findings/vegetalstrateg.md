# vegetalstrateg

Source: https://vegetalstrateg.ro/ (read on 23 December 2026). The site is one page in six languages.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home page (Romanian) | `/` |
| English | `/en` |
| Italian | `/it` |
| German | `/de` |
| French | `/fr` |
| Spanish | `/es` |
| Home (on the language pages) | "Română" in the language list; the logo leads to the start of the current language |
| Contact form | `#contact` on every page: phones, e-mail with a prepared subject, and a link to the form on the official site |

The language list is the site's only original menu. It is kept as a dropdown, in the same order, with names instead
of flags. The four items before it lead to the sections of the page, which follow the order of the original text.

## Content choices

- Every sentence comes from the firm's own text. The other languages say what the Romanian text says.
- "Calitatea este garantată" is the firm's own claim and is kept only in its words.
- The site speaks of sale from its own warehouse, not of wholesale, so the pages do not say "en gros".
- The logo is traced from the header of the existing site. The first photo comes from the same header; it is
  enlarged and converted. It is an illustration: do not caption it as the firm's warehouse, staff or goods.
- The row of vegetables is linked from the existing site. CSS crops it between two vegetables; its alt text names only what is visible. The text does not name those vegetables, so they are not listed as the assortment.
- Fax numbers are plain text, not `tel:` links.

## Open placeholders

- Street address of the warehouse and opening hours (marked in the contact section).
- Product list and prices (the page says they are not published and asks visitors to call).
- Legal name, CUI and registration number: not on the firm's site, so left out.

## For the next site

- `<html lang>` for several languages with one route: put the root layout in `src/app/[[...slug]]/layout.tsx`, with
  `src/app/global-not-found.tsx` and `experimental.globalNotFound: true`. No layout per language is needed.
- `SiteMenu` got two small additions here: `hint` (a hidden word before a group's label, "Limba: Română") and `lang` on links.
- `crawl.mjs` knows the unofficial-site notice only in Romanian, Hungarian and English. Its reports for `/it`, `/de`, `/fr` and `/es` are false; check those by hand.

## Questions for the company

- What are the street address and opening hours of the warehouse, and the current products and prices?
