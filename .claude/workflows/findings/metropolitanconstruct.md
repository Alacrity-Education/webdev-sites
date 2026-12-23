# metropolitanconstruct

Prototype for METROPOLITAN CONSTRUCT SRL, București: PVC and aluminium windows, curtain walls and conservatories.
Source: https://metropolitan-construct.ro/, all pages read on 23 December 2026. Romanian only.
Code started from `site/oneplast` (sections, gallery, contact); texts, figures, pictures, colours and first screen are this firm's own.

## Original menu and where each item went

| Original | Here |
| --- | --- |
| Home | `/` |
| Despre noi | `/despre-noi` |
| Tipuri de profile PVC și aluminiu | `/profile`, a menu group with every series |
| Trocal InnoNova 70 AD, Trocal 88+ | `/profile/trocal-innonova-70-ad`, `/profile/trocal-88-plus` |
| Trocal, Koemmerling și KBE soluții AluClip | `/profile/aluclip` |
| Uși culisante Premidoor și Premiline | `/profile/usi-culisante` |
| Koemmerling Eurofutur Clasic și Elegance | `/profile/koemmerling-eurofutur` |
| KBE 70, KBE 88 | `/profile/kbe-70`, `/profile/kbe-88` |
| Confort, Innonova 70, Seria 900, Alu clip (site map) | `/profile/alte-serii-trocal`, with a request to phone first |
| Aluminiu Profilco, Aluminiu Reynaers | `/profile/aluminiu-profilco`, `/profile/aluminiu-reynaers` |
| Curtain walls, wintergarten and pools (sections of the two aluminium pages) | `/profile/pereti-cortina-wintergarten`, once |
| Accesorii tâmplărie | `/profile/accesorii` |
| Colour lists repeated on each series page | `/profile/culori`, once; the sliding doors keep their own list |
| Garanții și certificat de calitate | `/garantii`; the certificate itself is linked |
| Sfaturi și informații | menu group: `/sfaturi/intretinere`, `/sfaturi/condens` |
| Cerere ofertă | `/cerere-oferta`, the highlighted button; the form is linked, not copied |
| Galerie | `/galerie` |
| Contact | `/contact`; the form is linked, not copied |
| Harta site | replaced by the footer, which repeats the menu groups |

## Placeholders

- Opening hours (`/contact`).

## Questions for the firm

- Which opening hours apply, and can customers visit Bd. Basarabia nr. 250 without an appointment?
- In which sector is it, and is it also the registered seat?
- Which profile series, brands and colours should the site show, and which are in stock?
- What guarantee applies to aluminium work?
- How many rows of gaskets and which Uf does Eurofutur have?
- What is the frame width of Reynaers CS 59?
- Which PVC series, besides those named on the AluClip page, can be clad in aluminium?
- What is the thickest glass for KBE 70, and with which adapter?
- Where and when were the works in the gallery done?
- Is there a vector file of the logo?

## Choices

- Colours from the logo: its black as charcoal, its red for headings, buttons and the frame of the first photo.
- The motif is the arched window that stands for the T in the logo. It frames the first photo and nothing else.
- The logo is redrawn as SVG: Gelasio and Archivo Narrow outlines placed over the published picture, the window drawn by hand.
- First picture: the firm's photo of a tall glazing in a red frame, linked.
- The home page starts from the job ("Alegeți după lucrare") and leads to the profiles.
- Changed photo copies in `public/images`: accessories and one interior view (files of 0.8 to 1.5 MB made smaller), four gallery photos cropped or retouched to leave out people or another company's sign, and the share picture. Everything else is linked.
- Figures of the PVC series are in `content/globals/series.json`; the comparison and the series pages read the same values.
- Interior views that show no work of the firm carry the caption "Imagine de prezentare".
- The scanned certificate is not copied: it may be reproduced only with the consent of its issuer.
- RAL samples on `/profile/culori` are approximate screen colours, and the page says so.

## For the next site

- A serif logo that exists only as a small picture can be rebuilt sharply with fontTools: find a font of the same proportions, scale it to the height of the capitals, spread the difference in width evenly between letters, and compare the two one above the other.
- An arched frame needs only `border`, `border-radius: 50vw 50vw 0 0` and `overflow: hidden`; choose a photo whose upper corners are sky or plain wall.
- Small profile drawings (150 to 450 px) look right with `object-fit: scale-down` in a white card of fixed height.
- `serve.mjs` on a busy port fails without a message in the terminal: compare the page title before testing.
