import type { Lang } from './routes'

export const SITE_NAME = 'Aticream'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
export const READ = { ro: '23 decembrie 2026', en: '23 December 2026' }

const ro = {
  locale: 'ro_RO',
  skip: 'Salt la conținut',
  logo: 'Aticream, prima pagină',
  langs: 'Limba',
  menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  nav: { home: 'Prima pagină', about: 'Despre noi', products: 'Produse', all: 'Toate produsele', horeca: 'Horeca', person: 'Persoana de contact', contact: 'Contact' },
  call: 'Sunați',
  weight: 'Greutate',
  volume: 'Volum',
  pack: 'Ambalaj',
  product: 'Produs',
  flavours: 'Arome',
  flavour: 'Aromă',
  pages: 'Pagini',
  distributor: 'Distribuitor',
  maker: 'Producător',
  others: 'Alte feluri de înghețată',
  inPage: 'Produse pe această pagină',
  crumbs: 'Unde vă aflați',
  todo: 'De completat',
  phoneFax: 'Telefon și fax',
  email: 'E-mail',
  address: 'Adresa',
  map: 'Satul Târnovița pe hartă',
  notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  band: {
    title: 'Comenzi și prețuri',
    text: 'Firma nu publică prețuri și nici cantitatea minimă. Sunați la fabrică sau direct la vânzări.',
  },
  notFound: { title: 'Pagina nu a fost găsită', text: 'Adresa nu există sau a fost schimbată.' },
}

const en: typeof ro = {
  locale: 'en_GB',
  skip: 'Skip to content',
  logo: 'Aticream, home page',
  langs: 'Language',
  menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
  nav: { home: 'Home', about: 'About us', products: 'Products', all: 'All products', horeca: 'Horeca', person: 'Contact person', contact: 'Contact' },
  call: 'Call',
  weight: 'Weight',
  volume: 'Volume',
  pack: 'Packaging',
  product: 'Product',
  flavours: 'Flavours',
  flavour: 'Flavour',
  pages: 'Pages',
  distributor: 'Distributor',
  maker: 'Producer',
  others: 'Other kinds of ice cream',
  inPage: 'Products on this page',
  crumbs: 'You are here',
  todo: 'To be completed',
  phoneFax: 'Phone and fax',
  email: 'E-mail',
  address: 'Address',
  map: 'Târnovița village on the map',
  notice: 'Redesign proposal by Alacrity. Unofficial website; official website:',
  band: {
    title: 'Orders and prices',
    text: 'The company publishes no prices and no minimum order. Call the factory, or the sales contact directly.',
  },
  notFound: { title: 'Page not found', text: 'The address does not exist or has changed.' },
}

export const T: Record<Lang, typeof ro> = { ro, en }
