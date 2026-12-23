# agroramian (Agro Ramian, Plopșoru, comuna Daia, Giurgiu)

Source: http://agroramian.ro/.

## Original menu and where each item went

The original menu is flat, with six items, so there are no dropdowns. The order is kept.

| Original | Here |
| --- | --- |
| Pagina principală | `/` (Acasă) |
| Noutăţi | no page |
| Produse | `/produse`, in the same order, with one section for each kind of work; cereal production, from the home page, is the last section |
| Despre noi | `/despre-noi` |
| Contact (an e-mail link) | `/contact`: the three phones, e-mail, contact person and address from the home page |
| Cariere | `/cariere` |

## Decisions

- Services, tractor powers and the job notice stand beside a request to phone first.
- The name is written "Agro Ramian", as the firm writes it.
- The works, the tractors, the job notice and the plans for the future are given with the year 2011.
- Photos: `public/images/` holds converted WebP copies; one is cropped. `distribuire.jpg` is made from the ploughing photo.
- The combine photo and the location picture are not used. The address opens a map search, not a confirmed point.
- Photo captions say what the picture shows and do not link it to a tractor in the rental list.
- Colours: soil brown and wheat gold, already used by the firm. The name is set in type (Barlow).

## Questions for the firm

- Which cereals do you grow, and how can they be bought?
- Which works and machines should be shown, and at what prices?
- Do the rented machines come with an operator?
- In which area do you work?
- Which phone number is for which kind of work, and what are the opening hours?
- What are the legal form, CUI and trade register number?
- Which jobs should be shown?
- Which photos and logo should be used?
- What news would you like to publish?

## For the next site

- Photos of 640 px suit a split first screen: the photo's lower edge stands in a flat band of colour, and nothing is enlarged on a desktop.
- For the menu to start at 1024 px, change both `@media` rules in `site-menu.css` and the one for `.call` in `globals.css`.
- Take `src/data/index.ts` together with the rest of `src/` from the site you copy: the one on `main` imports `payload-types`.
- `serve.mjs` on a port in use leaves another site's pages on the screen. Ask the system for a free port.
