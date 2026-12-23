import { bistrita, prislop, sibiu, transalpina, transfagarasan, type Photo } from './photos'

/** The five excursions of excursii.html, with their stops in the published order. */
export type Tour = { slug: string; name: string; short: string; stops: string[]; photo: Photo }

export const tours: Tour[] = [
  {
    slug: 'manastiri-valcene',
    name: 'Mănăstiri vâlcene',
    short: 'Bistrița, Hurez, Dintr-un Lemn și ceramica de Horezu',
    stops: ['Mănăstirea Bistrița', 'Mănăstirea Hurez', 'Mănăstirea Dintr-un Lemn', 'Ceramica Horezu'],
    photo: bistrita,
  },
  {
    slug: 'transalpina',
    name: 'Transalpina',
    short: 'Rânca, Obârșia Lotrului, Vidra și Valea Lotrului',
    stops: ['Râmnicu Vâlcea', 'Mănăstirea Govora', 'Ceramica Horezu', 'Stațiunea Rânca', 'Transalpina', 'Obârșia Lotrului', 'Vidra', 'Voineasa', 'Valea Lotrului'],
    photo: transalpina,
  },
  {
    slug: 'arsenie-boca',
    name: 'Mormântul părintelui Arsenie Boca',
    short: 'Mănăstirea Prislop, apoi Cetatea Devei sau Castelul Huniazilor',
    stops: ['Mănăstirea Prislop (Arsenie Boca)', 'Cetatea Devei (tur istoric) sau Castelul Huniazilor'],
    photo: prislop,
  },
  {
    slug: 'transfagarasan',
    name: 'Transfăgărășan',
    short: 'Avrig, Lacul Bâlea, Lacul Vidraru și Curtea de Argeș',
    stops: ['Mănăstirea Cornet', 'Palatul Brukenthal (Avrig)', 'Cârțișoara', 'Cascada Bâlea', 'Lacul Bâlea', 'Cascada Capra', 'Lacul Vidraru', 'Mănăstirea Curtea de Argeș'],
    photo: transfagarasan,
  },
  {
    slug: 'sibiu-alba-iulia',
    name: 'Sibiu – Alba Iulia',
    short: 'Centrul istoric din Sibiu, Sebeș și cetatea din Alba Iulia',
    stops: ['Mănăstirea Cornet', 'Sibiu (centrul istoric și Muzeul Brukenthal)', 'Sebeș', 'Alba Iulia (cetatea istorică)'],
    photo: sibiu,
  },
]
