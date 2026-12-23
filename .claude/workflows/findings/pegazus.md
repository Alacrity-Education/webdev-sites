# pegazus

Redesign prototype for PEGAZUS SRL, Odorheiu Secuiesc (Székelyudvarhely), Harghita county: hardware for windows and doors.
Source: https://www.pegazus.ro/, read on 22 December 2026. Hungarian at `/`, Romanian at `/ro`, English at `/en`, as in the original.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Aktuális: Újdonságok, Akciók | to be supplied: `/rolunk#todo`, linked in the footer |
| Termékek | `/termekek` |
| Ablak vasazat: Bukó-nyíló, Toló-bukó, Emelőtoló | menu group; `/termekek/buko-nyilo-ablakok`, `/tolo-buko-ablakok`, `/emelotolo-teraszkijarat` |
| Ajtó vasazat: Bejárati ajtózárak, Beltéri ajtózárak, Pántok, Cilinderek | menu group; `/termekek/bejarati-ajtozarak`, `/belteri-ajtozarak`, `/pantok`, `/cilinderek` |
| Vízvetők, Zsalugáter vasazat, Csavarok | `/termekek/vizvetok`, `/zsalugater-vasazat`, `/csavarok` |
| Tömítők (3 tabs), Kilincsek, Szúnyoghálók | sections of `/termekek/tomitok-kilincsek-szunyoghalok` (one line of text each in the original) |
| Szolgáltatások; Referenciák: Termékek, Családi házak | to be supplied: `/rolunk#todo`, linked in the footer |
| Rólunk (Romanian: Contact, English: About us) | `/rolunk`, `/ro/contact`, `/en/about-us` |

The tabs of the window and door pages stay as a row of links above the title.
New: `/katalogusok` lists the 36 PDF documents that stand on the product pages.
English has no text of its own for entrance locks, internal locks and shutter hardware, so those links lead to the Romanian page and say so.

## To be supplied by the firm

- photo of the shop
- news and promotions, services and their terms, references
- range of seals, silicones, PU foam, handles and mosquito nets, with photos
- date of the opening hours; stock and prices
- whether the 5-year (Euro-Elzett Multisoft) and 10-year (Maco Rustico finish) guarantees and the MABISZ recommendation still apply
- meaning of the asterisk beside some backset sizes

## To ask the firm

The pages show one value and ask visitors to confirm it; the sources are here.

- TB100 hinge: four colours in Hungarian and English, three in Romanian, which also names greenteQ. Four are shown.
- Cylinders: brass in Hungarian and English, "bronz-nichel" in Romanian. Brass is shown.
- Z-TS lock, backset 55: asterisk only in Romanian. Each language keeps its own page. What does the asterisk mean?
- SKB-Z: the page and the fitting instructions give a height up to 2700 mm, the 2014 catalogue 2400 mm. The page asks visitors to check above 2400 mm.
- SKB-S and SKB-SE: 1000 to 2350 mm on the page and in the catalogues, 840 to 2450 mm in the fitting instructions. The page is followed.
- The PAS ventilation gap of 6 mm stands only on the English page, so it is left out.
- The Rustico catalogue is dated 2015 inside, though its file name says 2014.
- Sentences that compare the products with competitors are left out.

## Choices

- First picture: our own drawing of a window, two doors and two terrace doors (`src/components/Scene.tsx`). Its numbers and the list below lead to the 13 product groups.
- All product pictures are linked and never drawn larger than they are (430 px at most, one drawing 630 px).
- The logo is traced with `potrace` from the published PNG, in colour and in white.
- The two YouTube videos of the original are left out: it could not be confirmed that they are public.
- The map link is a street search and says so.
- The Facebook address is taken from the official page and was not opened.

## For the next site

- Technical PDFs: open them. Their covers give the real year and languages, and their limits can differ from the web page.
- `contrast.mjs` reports the white numbers in the SVG (they stand on dark circles it does not see).
- An `.x ~ ul` rule for the folding footer group also hid the second list after it. Look at the footer on a phone.
- In the phone menu, single links after a titled group look like part of that group. A line above the first one helps (`site-menu.css`).
- Text that comes from data files can be tied in one place (`src/site/tidy.ts`): "19 mm" and "mm-es" stay on one line.
- A linked picture can have a white strip inside it. In a list it then looks narrower than its neighbours: scale it a little inside a box with `overflow: hidden`.
