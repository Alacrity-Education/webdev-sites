# pegazus

Prototype for PEGAZUS SRL, Odorheiu Secuiesc (Székelyudvarhely), Harghita county: hardware for windows and doors.
Source: https://www.pegazus.ro/, read on 22 December 2026. Hungarian at `/`, Romanian at `/ro`, English at `/en`, as in the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Aktuális: Újdonságok, Akciók | to be supplied: `/rolunk#todo`, linked in the footer |
| Termékek | `/termekek` |
| Ablak vasazat: Bukó-nyíló, Toló-bukó, Emelőtoló | menu group; `/termekek/buko-nyilo-ablakok`, `/tolo-buko-ablakok`, `/emelotolo-teraszkijarat` |
| Ajtó vasazat: Bejárati ajtózárak, Beltéri ajtózárak, Pántok, Cilinderek | menu group; `/termekek/bejarati-ajtozarak`, `/belteri-ajtozarak`, `/pantok`, `/cilinderek` |
| Vízvetők, Zsalugáter vasazat, Csavarok | `/termekek/vizvetok`, `/zsalugater-vasazat`, `/csavarok` |
| Tömítők (3 tabs), Kilincsek, Szúnyoghálók | sections of `/termekek/tomitok-kilincsek-szunyoghalok` |
| Szolgáltatások; Referenciák: Termékek, Családi házak | to be supplied: `/rolunk#todo`, linked in the footer |
| Rólunk (Romanian: Contact, English: About us) | `/rolunk`, `/ro/contact`, `/en/about-us` |

The tabs of the window and door pages stay as a row of links above the title.
New: `/katalogusok` lists the 36 PDF documents that stand on the product pages.
For entrance locks, internal locks and shutter hardware, the English links lead to the Romanian page and say so.

## Questions for the firm

- Can the firm send a photo of the shop?
- Which news and promotions, services with their terms and references should be shown?
- What is the range of seals, silicones, PU foam, handles and mosquito nets, with photos?
- From what date do the opening hours apply, and what are stock and prices?
- Do the 5-year (Euro-Elzett Multisoft) and 10-year (Maco Rustico finish) guarantees and the MABISZ recommendation apply?
- What does the asterisk beside some backset sizes mean (also Z-TS, backset 55)?
- In how many colours is the TB100 hinge made? Four are shown.
- Are the cylinders brass? Brass is shown.
- Up to which height can SKB-Z be used? The page asks visitors to check above 2400 mm.
- Which height range applies to SKB-S and SKB-SE? The page (1000 to 2350 mm) is followed.
- Does the PAS ventilation gap of 6 mm apply?

## Choices

- First picture: our own drawing of a window, two doors and two terrace doors (`src/components/Scene.tsx`). Its numbers and the list below lead to the 13 product groups.
- All product pictures are linked and never drawn larger than they are (430 px at most, one drawing 630 px).
- Each language keeps its own page for the Z-TS lock. Sentences that compare the products with competitors are left out.
- The logo is traced with `potrace` from the published PNG, in colour and in white.
- The two YouTube videos of the original are not shown.
- The map link is a street search and says so.
- The Facebook address is taken from the official page and was not opened.

## For the next site

- Technical PDFs: open them. Their covers give year and languages, and they state technical limits.
- `contrast.mjs` reports the white numbers in the SVG (they stand on dark circles it does not see).
- An `.x ~ ul` rule for the folding footer group also hid the second list after it. Look at the footer on a phone.
- In the phone menu, single links after a titled group look like part of that group. A line above the first one helps (`site-menu.css`).
- Text that comes from data files can be tied in one place (`src/site/tidy.ts`): "19 mm" and "mm-es" stay on one line.
- A linked picture can have a white strip inside it. In a list it then looks narrower than its neighbours: scale it a little inside a box with `overflow: hidden`.
