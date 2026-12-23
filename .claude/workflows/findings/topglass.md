# topglass

Redesign proposal for TOP GLASS SRL, Oradea: PVC and aluminium joinery, insulating glass, shutters, blinds, insect screens, sills.
Source: https://topglass.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

The original has a flat top bar and a side list of materials and products with sub-lists.

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre Noi, Certificari, Parteneri | menu group "Despre noi": `/despre-noi`, `/certificari`, `/parteneri` |
| Proiecte, with seven categories | `/proiecte`, a section each |
| Contact | `/contact` |
| Tamplarie PVC: 6, 5 and 3 chambers | group "Tâmplărie": `/tamplarie-pvc`, three profiles side by side |
| Tamplarie Aluminiu: M940, M9400, M9650, M11000, M11500, M900, M300, M19800, M6 | `/tamplarie-aluminiu`, a table to choose from and a section each |
| Sticla Termoizolanta, Feronerie | `/sticla-termoizolanta`, `/feronerie` |
| Ferestre: PVC, Aluminiu, Mansarda | group "Produse": `/produse/ferestre`, a section each |
| Glafuri / Pervaze: exterior, interior | `/produse/glafuri` |
| Jaluzele: orizontale, verticale; Rulouri Interioare Textile | `/produse/jaluzele` |
| Marchize, Obloane | `/produse/marchize-obloane` |
| Pereti Cortina | `/produse/pereti-cortina` |
| Plase Insecte / Tantari, ten types | `/produse/plase-insecte`, a table and a section each |
| Rulouri Exterioare / Rolete, three types | `/produse/rulouri-exterioare` |
| Usi: sticla, MDF, pliante | `/produse/usi`, with the PVC and aluminium doors first, also in the menu |
| Informatii Utile: Condensul, Glosar Termeni | menu group: `/informatii-utile/condensul`, `/informatii-utile/glosar` |

## To be supplied by the firm

- street addresses and opening hours of the two showrooms (placeholder on `/contact`)
- registered office and registration numbers
- largest sizes for fixed PVC, horizontal roller and 2-3-4 leaf insect screens (the page tells visitors to ask)

## Questions for the firm

- Are both showrooms, Cantemir and Dacia, open, and is there another location?
- Do the 25% reduction, the free transport and fitting, and the 5-year fitting guarantee apply now? The home page asks visitors to confirm them by phone.
- Which profile series are offered today, and what is the greatest sash weight for M300?
- Is the team list current?
- Can it send the suppliers' certificates that are valid today?
- In which places and years were the projects done? Photos have no captions here.
- Which photo shows the Dacia showroom?
- Which brands may appear on the showroom signs in photos: is Schüco still one of them?
- Is the glazed terrace shown for curtain walls made of PVC or aluminium?

## Choices

- Colours: the blue and red of the logo. Motif: its red stripes, only under the first screen and above the footer.
- The logo is traced in two colourings: blue letters on white, and white letters on blue, as on the shop signs (`public/images/`).
- All photos are linked. The small profile pictures (190 px) stay at that size and are cropped with CSS to the part above the supplier's logo.
- The home page video is not used: nothing says which factory it shows.
- Certificates are the suppliers' and carry their dates.
- There is no form on the original, so none here: phone, or an e-mail that opens with the points to fill in.

## For the next site

- Logo tracing: one colour channel can separate the letters cleanly. Here the letters are dark in the red channel while red and white are both light. Regular stripes behind them are better drawn as rectangles, with an outline around the letters (`paint-order: stroke`).
- Three products side by side with the same figures: put the `dl` rows in a CSS `subgrid`, so they line up when one value takes two lines (`.profiles`).
- A table published as a picture can become real numbers with two selects over it (`src/components/DewPoint.tsx`). Check the typed numbers against the formula.
- A wide menu panel with groups of very different length: place the groups with `grid-area`, the long one across all rows.
- Montages sort file names as text (1, 10, 11, 2): check numbers against pictures before writing alt texts.
