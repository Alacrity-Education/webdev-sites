# oamrcarasseverin: OAMGMAMR Filiala Caraș-Severin

Source: https://oamgmamr-cs.ro/, read on 22 December 2026. There is no `robots.txt` (404). The terms page is a data
protection notice and does not limit reuse; the footer has a plain copyright line. Romanian only.
Built from the finished model of a sister branch: same code, own facts, colours, drawing, type and menu.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Acasă | `/` |
| Despre noi: Prezentare filială; Structura la nivel de filială | `/prezentarea-filialei`; `/structura-filialei` |
| Despre noi: Structura la nivel național; Filiale OAMGMAMR | external links to the same pages |
| Legislație: Statut; Regulament; Codul de etică; Legislație de interes | `/legislatie#statut`, `#regulament`, `#codul-de-etica`, `#acte` |
| Cursuri E.M.C. | `/cursuri` |
| Exercitarea profesiei: Ce înseamnă să fii membru; Certificat de membru; Aviz anual; Autorizarea exercitării profesiei; Suspendare | `/ce-inseamna-sa-fii-membru`, `/certificat-de-membru`, `/aviz-anual`, `/autorizarea-exercitarii-profesiei`, `/suspendarea-calitatii-de-membru` |
| Contact | `/contact` |
| Side group Informații de interes: Anunțuri; Examen de grad principal; platform; credits; POLMED; ICN | menu group with the same name; `/anunturi`, `/grad-principal`, `/cursuri#credite`, the rest external |
| Side group Termeni și condiții | external links in the footer |

New pages from the notices and decisions the branch publishes: `/cotizatie`, `/formulare`, `/duplicat-certificat`, `/parafa`,
`/recunoastere-calificari` (UE, status certificate, states outside the UE), `/reatestare`.

## Where official pages differ

- Suspension: the branch page (undated) and Hotărârea 29/2017 differ on when it takes effect, unemployment and sick leave. The decision is used; the differences are listed on the page.
- Insurance: the branch page has a shorter list than Hotărârea 20/2023. The decision is used.
- Dues: Hotărârea 34/2018 replaced the sums of Hotărârea 31/2017 and matches the branch page. Hotărârea 21/2019 removed the fees for the duplicate and for the courses for infirmiere; this branch does not publish it, so it is linked from the Brașov branch.
- Hotărârea 34/2018 removed the fee of art. 8 f), for titles obtained in other EU states and recognised in Romania. The 100 lei of the notice of 02.03.2026 is for Romanian titles used abroad, so both stand.
- Stamp certificate: the 2024 notice gives Monday to Thursday 10–14, the contact page Tuesday and Thursday 10–13. Both are quoted.

## Open placeholders

- Licence 2027: last date, fee, duration. The collection procedure is quoted from the 2023 notice and labelled so.
- Holiday schedule: none published by 22.12.2026. The note hides itself after 8 January 2027 (`holiday` in `filiala.json`).
- Transfer: request, documents, duration. Status certificate: request, documents, duration. Duplicate: request form, duration.
- Address for checking credits. Courses with physical presence; exam 2027; reattestation committee; current term of the council.
- A photo of the office. The home page has a drawing made from the road in the logo.

## For the next site

- `sums` in `filiala.json` names each fee, so pages do not depend on the order of the fee table.
- `holiday` in `filiala.json` covers days for which the branch announced nothing: no „deschis acum” is shown then.
- Seven menu items and a long branch name need 1360 px before the bar fits.
- For the small logo, redrawing the cross and road as one path gave a cleaner result than tracing 120 px.
