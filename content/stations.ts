import { official } from './company'

/** Departure places, each with the official page that names it and the date of that page. */
export type Station = { town: string; name: string; address: string; more?: string; dated: string; source: string }

export const stations: Station[] = [
  {
    town: 'Horezu',
    name: 'Autogara Transmontana',
    address: 'str. General Magheru nr. 9',
    dated: 'pagină nedatată',
    source: official.service,
  },
  {
    town: 'Râmnicu Vâlcea',
    name: 'Autogara Obadă Trans',
    address: 'str. Crișan nr. 5, Complex M',
    more: 'Lângă Kaufland, la 100 de metri de gară.',
    dated: 'pagină nedatată',
    source: official.service,
  },
  {
    town: 'Craiova',
    name: 'Autogara A.C.O.T.P. Dolj',
    address: 'în complexul Bacriz',
    more: 'Plecările se fac de aici de la 1 aprilie 2014.',
    dated: 'anunț din 6 aprilie 2014',
    source: official.news,
  },
  {
    town: 'Timișoara',
    name: 'Autogara Normandia',
    address: 'Calea Stan Vidrighin nr. 12',
    more: 'Fosta Calea Buziașului, vizavi de Cimitirul Buziaș. Plecările se fac de aici de la 16 ianuarie 2016.',
    dated: 'anunț din 25 octombrie 2016',
    source: official.news,
  },
]
export const stationOf = (town: string) => stations.find((s) => s.town === town)

/** Destinations that the official service page lists for the two bus stations. */
export const destinations: Record<string, string[]> = {
  'Râmnicu Vâlcea': ['Brașov', 'Târgu Jiu', 'București', 'Zătreni', 'Horezu', 'Alunu', 'Berbești', 'Oteșani', 'Șirineasa', 'Bistrița'],
  Horezu: ['Craiova', 'Timișoara', 'Băile Herculane', 'Drobeta-Turnu Severin', 'Orșova', 'Filiași', 'Strehaia', 'Târgu Jiu', 'Pitești', 'Brașov', 'București', 'Râmnicu Vâlcea'],
}
/** Places around Horezu, from the same page. */
export const nearby = ['Costești', 'Bistrița', 'Romanii de Sus', 'Romanii de Jos', 'Măldăreștii de Sus', 'Oteșani', 'Popești', 'Șirineasa', 'Pietrari', 'Berbești', 'Alunu', 'Grădiștea', 'Zătreni', 'Stroești', 'Dianu']
/** Which of the two stations lists this destination. */
export const listedAt = (town: string) =>
  ['Horezu', 'Râmnicu Vâlcea'].filter((s) => destinations[s]!.includes(town) || (s === 'Horezu' && nearby.includes(town)))
