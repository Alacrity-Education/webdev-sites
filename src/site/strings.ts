import type { Lang } from '@/types'

export const SITE_NAME = 'Prima Olives'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://primaolives.ro/'

export const LANGS: Lang[] = ['ro', 'en']
export const LANG_NAME: Record<Lang, string> = { ro: 'Română', en: 'English' }
export const LOCALE: Record<Lang, string> = { ro: 'ro_RO', en: 'en_GB' }
export const homeOf = (lang: Lang) => (lang === 'ro' ? '/' : `/${lang}`)
/** "021 352 87 58" as a number that can be called from any country. */
export const tel = (phone: string) => `tel:+4${phone.replace(/ /g, '')}`

export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'prima pagină',
    language: 'Limba',
    call: 'Sunați la depozit',
    external: 'pe alt site',
    missing: 'De completat',
    phone: 'Telefon depozit',
    fax: 'Fax',
    email: 'E-mail',
    pages: 'Pagini',
    contact: '/contact',
    address: ['Șos. București-Urziceni nr. 31', 'Com. Afumați, jud. Ilfov'],
    stand: ['Complex Expo Market Doraly', 'Pavilionul Legume-Fructe, stand 5-24'],
    map: 'Vedeți pe hartă',
    bandTitle: 'Cereți o ofertă',
    bandText: 'Spuneți ce produs doriți, în ce ambalaj și în ce cantitate. Prețul și disponibilitatea se confirmă de la depozit.',
    bandWrite: 'Scrieți un e-mail',
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
    net: 'net',
    ask: 'cantitatea se confirmă la telefon',
    calibre: 'Calibru',
    calibres: 'calibre',
    seeCalibres: 'Vedeți toate calibrele',
    black: 'măsline negre',
    green: 'măsline verzi',
    products: 'produse',
    see: { olives: 'Vedeți măslinele', preserves: 'Vedeți conservele', halva: 'Vedeți halvaua' },
    cols: ['Produs', 'Ambalaj', 'Cantitate', 'Calibru'],
    print: 'Tipăriți lista',
    range: 'Calibru',
    trade: 'Denumire',
  },
  en: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'another website' },
    home: 'home page',
    language: 'Language',
    call: 'Call the warehouse',
    external: 'another website',
    missing: 'To be supplied',
    phone: 'Warehouse phone',
    fax: 'Fax',
    email: 'E-mail',
    pages: 'Pages',
    contact: '/en/contact',
    address: ['Șos. București-Urziceni nr. 31', 'Afumați, Ilfov county, Romania'],
    stand: ['Expo Market Doraly', 'Fruit and vegetable hall, stand 5-24'],
    map: 'See it on a map',
    bandTitle: 'Ask for an offer',
    bandText: 'Tell us which product you need, in which pack and how much of it. The warehouse confirms price and availability.',
    bandWrite: 'Write an e-mail',
    notice: 'Redesign proposal by Alacrity. Unofficial site; the official site is:',
    net: 'net',
    ask: 'quantity confirmed by phone',
    calibre: 'Calibre',
    calibres: 'calibres',
    seeCalibres: 'See all calibres',
    black: 'black olives',
    green: 'green olives',
    products: 'products',
    see: { olives: 'See the olives', preserves: 'See the preserves', halva: 'See the halva' },
    cols: ['Product', 'Pack', 'Quantity', 'Calibre'],
    print: 'Print the list',
    range: 'Calibre',
    trade: 'Trade name',
  },
} as const
