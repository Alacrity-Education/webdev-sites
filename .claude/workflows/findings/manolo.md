# manolo

SC MANOLO SRL, Arad: international road haulage, truck and trailer service, parts store and importer.
Source: https://manolo.ro/, read on 23 December 2026. Romanian and English, as on the original.

## Original menu and where each item went

| Original group | Item (RO / EN) | Here |
| --- | --- | --- |
| Compania / Company | Despre noi / About us | `/despre-noi`, `/en/about-us` |
| | Contact | `/contact`, `/en/contact`; also the highlighted button |
| Servicii / Services | Transport / Transportation | `/transport`, `/en/transportation` |
| | Service / Truck Service | `/service`, `/en/truck-service` |
| | Galerie foto / Photo Gallery | `/galerie-foto`, `/en/photo-gallery` |
| Piese / Auto parts | Magazin piese auto / Auto Parts Store | `/magazin-piese-auto`, `/en/auto-parts-store` |
| | Importator piese auto / Auto parts importer | `/importator-piese-auto`, `/en/auto-parts-importer` |
| | Carrocerías Vic | `/carrocerias-vic`, `/en/carrocerias-vic` |
| Outside the menu | Oferta lunii / Offer of the month | section "Promoții" ("Promotions"), `#oferta` (`#offer`), on the store and service pages: visitors are asked to phone |
| Outside the menu | Contact form | link on `/contact`; e-mail buttons open a message that lists what to write |

## Choices

- Three department signs carry the direct phone numbers. Their shape comes from the roadside sign in front of the building.
  Red is the logo; blue is the tarpaulin of the trailers and marks transport.
- Romanian pages show national phone numbers, English pages +40.
- Photos are linked. Photos where another company's name is readable are left out. The only changed copy is the share picture. The logo was traced from the published one.
- The map is drawn from OpenStreetMap data (map API, one request); the building with number 292 contains the published GPS point.

## Questions for the company

- Opening hours of the truck service, the two stores and the office?
- Countries and routes, number and type of vehicles, licences for transport?
- Is forwarding ("Expediții", written on the trailers) offered as a separate service?
- Is the Deva store open at Calea Zarandului 15a?
- Which insurers have a contract with the service now?
- Which makes does the service represent now, and is the Carrocerías Vic exclusivity still in force?
- Which vehicles does the ITP station accept, and are the tachograph checks still done?
- Which promotions apply now?
- Is there a vector file of the logo?

## For the next site

- A place with a published GPS point: one request to `api.openstreetmap.org/api/0.6/map?bbox=` gives roads and buildings for about 2 × 2 km.
  Put the labels over the SVG as HTML, so they keep their size on phones.
- `global-not-found.tsx` can use the same `Shell` as the pages; `LangSwitch` then falls back to the home page.
