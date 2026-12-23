import type { Texts } from '.'
import { ro } from './ro'

/** English has one page: the original offers only its "About us" text in English. */
export const en: Pick<Texts, 'ui' | 'meta'> = {
  ui: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    languages: 'Language',
    home: 'home page',
    homeLabel: 'Home',
    call: 'Call',
    footerMenu: 'Pages',
    disclaimer: 'Redesign proposal made by Alacrity. Unofficial website; the official website is:',
    notFound: 'Page not found',
    notFoundText: 'There is no page at this address. Choose one of the links below.',
    map: 'Open the place in Google Maps',
    mapAlt: 'Map: ARIX is on Strada Lunca Oltului (DN12), north of the bridge over the Olt, on the river side of the street.',
    mapLabels: { ...ro.ui.mapLabels, centre: 'Centre', station: 'Station' },
    mapCredit: 'Map data: © OpenStreetMap contributors',
  },
  meta: {
    home: { title: 'Heating systems, building materials, steel and metal wares', description: 'Arix Impex sells pipes, fittings, radiators and steel products in Sfântu Gheorghe, Covasna County, Romania. Phone +40 267 326 517.' },
  },
}

export const english = {
  title: 'Pipes, radiators and steel in Sfântu Gheorghe',
  lead: 'Arix Impex sells heating systems, building materials, steel and metal wares, retail and wholesale. Please call before you come, to ask about stock and prices.',
  aboutTitle: 'About us',
  about: [
    'ARIX IMPEX, situated in Sfântu Gheorghe, Covasna County, Romania, was founded in 1994. The capital is entirely private. The company has its own vehicles and occupies an area of 3,000 square metres.',
    'In the beginning, it sold only materials for installations and heating systems, especially pipes. It has followed the needs of the market, continually widened its range of products and services, and developed partnerships with companies in Romania and abroad.',
    'Today it offers its clients, who come from several counties, a wide range of products, retail and wholesale: water, gas and central heating installations, steelwork and metal wares.',
  ],
  certificate: 'In 2003 the company was certified to ISO 9001:2000 by SRAC (certificate no. 1335), valid until 20 June 2006. Please ask by phone about current certificates.',
  missionTitle: 'Our mission',
  mission: 'Satisfy the needs of our clients, at high standards, for the benefit of both the company and the clients.',
  products: 'Products',
  productsLink: 'See the full list, in Romanian',
  productsNote: 'Each group opens the Romanian product list.',
  contact: 'Contact',
  hours: 'Opening hours: to be completed by the company. Please call first.',
}
