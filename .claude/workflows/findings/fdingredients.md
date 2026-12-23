# fdingredients (FD INGREDIENTS S.R.L., București)

Source: https://fdingredients.ro/, read on 23 December 2026. Its links lead to www.drink-ingredients.ro, the same site under the
company's former name. Both hosts answer 404 for robots.txt. No terms page. Romanian and English, on the same addresses there.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home icon | logo, `/` and `/en` |
| PORTOFOLIU, 9 groups and 46 products | the same groups, order and labels in one wide dropdown; `/portofoliu/<group>` and `/portofoliu/<group>/<product>` |
| SERVICII | `/servicii` |
| DESPRE NOI | `/despre-noi` |
| NOUTATI | `/noutati`: the five articles of 2020–2023 as pages, thirteen of 2012–2017 as links to the company's site |
| CONTACT | `/contact` |
| "English>" | "English" in the bar, to the same page (`/en/...`) |
| "Gaseste" and "Cauta in site" | one search over the portfolio, on `/` and `/portofoliu` |
| "Vreau detali" under each ingredient block | "Vreau detalii": an e-mail with the product and block in the subject |
| Sitemap | footer |
| Site Info, Terms & Conditions, Privacy policy | left out: no page behind them |

Left out: the promotion of July 2013 (ended).

## Content choices

- `content/catalog/*.json` was made from the saved product pages by script: Romanian diacritics added, spelling made uniform,
  "Drink Ingredients" read as "FD Ingredients". Every remaining word was compared with the source.
- Four group pages are only a heading on the original; here they list their products.
- The articles are in Romanian on both language versions of the original from 2017 on, so the English news list links to them.
- "Sole representative of Symrise" is on the home page and in the article documents up to March 2023.
- The Romanian and English texts about the company differ a little; each language keeps its own.
- The English services page also gives payment terms. The Romanian one does not, so they are left out.
- The postcode is left out until the company confirms it.
- Delivery in 48 hours has no date, so it always stands with the request to phone first.

## Placeholders

- Opening hours of the office and the warehouse; tax and registration numbers (marked on `/contact`).

## For the next site

- Pages in American spelling: let the search accept "flavour" and "colour" as well.
- After adding diacritics by script, list every word that occurs both with and without them, and read each in context.
- A catalogue with repeated blocks: parse the original HTML once into typed pieces (heading, list, label and text), then check it
  word by word against the source with the diacritics removed.
- Diacritics for a long text: list its distinct words (about 1300 here), write the corrected ones once, and treat the words that
  depend on context ("asigura", "textura", "aroma") as phrases.
- `src/site/components/SiteMenu.tsx` adds to the shared menu a wide panel with groups in columns, headings that are links, and
  groups that unfold one by one on phones. It passes `menu-test.mjs`.
- Each page draws its own header (`Shell`), so the language switch gets the address of the same page in the other language.
- A small logo made of even strokes is quicker to redraw as SVG strokes than to trace.

## Questions for the company

- Which white colours and which flour oxidation agents, besides ascorbic acid, are supplied today? They are not listed until confirmed.
- Is the black in the natural colours vegetable carbon (E 153)?
- Which smoke flavorings are supplied for meat products? In the EU their use there ends on 1 July 2029 (Regulation (EU) 2024/2067).
