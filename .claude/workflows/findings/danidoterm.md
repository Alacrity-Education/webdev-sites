# danidoterm

Redesign of DANIDO TERM SRL (DanidoTerm), Valea Seacă, Satu Mare county: PVC windows and doors, garage doors, accessories.
Source: https://danidoterm.ro/, read on 23 December 2026. Romanian only, as the original.

## Original menu and where each item went

The original bar is flat; the groups stand in a side column. Both are joined here in one dropdown.

| Original | Here |
| --- | --- |
| Produse | `/produse`, first link of the "Produse" dropdown |
| Side column "Tâmplărie PVC": Profile | `/profile`; the three system pages are its sections `#2d-ecoline`, `#streamline-sl76`, `#bluevolution-92` |
| Feronerie, Sticlă, Vitralii, Accesorii | `/feronerie`, `/sticla`, `/vitralii`, `/accesorii` |
| Modele uși construite | `/modele-usi-construite` |
| Modele uși cu panel ornamental | `/modele-usi-panel-ornamental` |
| Culori (front page and profile pages) | `/culori`, now in the menu |
| Side column "Uși garaj": Uși garaj secționale, Automatizări | `/usi-garaj`, `/automatizari` |
| Servicii, Galerie, Utile, Contact | same names |
| Front page: Despre noi | section on the front page |
| Contact form | not copied: a prepared e-mail, the phones and a link to the form on the official site |

## Questions for the firm

- Opening hours, is there a showroom?
- Area served, lead times, guarantee on joinery and fitting?
- Are design, advice and fitting still free? Shown with a request to phone.
- Which profile systems, foils, panels, hardware and motors are offered today, with current data?
- Place and year of the works in the photos?
- Does the firm make aluminium windows and doors? The site says "ask us" and keeps the slogan in the title only.
- Is the solar factor of ClimaGuard Solar 42%? That figure is used.
- Is colour 38 the same as colour 5? It is shown once.

## Choices

- Founded 2007 as the firm writes; the register number is of 2008. Both are shown where they belong.
- The address used for contact is Valea Seacă nr. 270.
- Comparisons with competitors and superlatives are left out.
- The film "Flux de lucru" is left out: it could not be confirmed as public.
- Vitralii 01, 10 and 15 are left out: a cartoon-like figure, a person's reflection, another company's name on the protective film.
- Accessory photos with a child or a pet are left out.
- Bent glass for the ornamental panels comes from the text on the glass sheet (`usi/2/1sticle.jpg`).
- All photos are linked. The logo (without the small slogan) and the 31 door drawings are redrawn as SVG.

## For the next site

- Line drawings of doors or windows on a white ground can become a colour picker: split the picture into glass, metal and lines by colour, trace each with `potrace -a 0`, and lay the result over a scanned foil sample turned by 90° (`src/components/Door.tsx`). One SVG per model, 6 KB on average, and no script needed to draw it.
- Foil scans carry a label and a hole at the edges: showing the middle 76% hides both.
- A sticky preview on phones needs `scroll-margin-top` on the radio buttons, or the keyboard moves to one behind it.
- Photos of mixed shape: `flex: ratio 1 calc(ratio * 16rem)` with a maximum width gives full rows of one height without cropping.
