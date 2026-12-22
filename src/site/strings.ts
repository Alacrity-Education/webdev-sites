import type { Lang } from '@/types'

export const SITE_NAME = 'Modarom'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
/** The company's own site, linked from the footer of every page. */
export const OFFICIAL_URL = 'https://www.modarom.ro/'

export const homeOf = (lang: Lang) => (lang === 'ro' ? '/' : '/en')
/** "home" → "/", "en" → "/en", "bijuterii" → "/bijuterii" */
export const addressOf = (slug: string) => (slug === 'home' ? '/' : `/${slug}`)

/** "0268 472 094" → "tel:+40268472094" */
export const tel = (phone: string) => `tel:+4${phone.replace(/\D/g, '')}`
/** Abroad the number needs its country code. */
export const shown = (phone: string, lang: Lang) => (lang === 'ro' ? phone : phone.replace(/^0/, '+40 ')).replace(/ /g, ' ')

export const T = {
  ro: {
    skip: 'Sari la conținut',
    menu: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    home: 'Acasă',
    call: 'Sunați',
    otherLang: 'English',
    otherShort: 'EN',
    external: 'pe alt site',
    larger: 'vedeți fotografia mare',
    of: 'din',
    previous: 'Înapoi',
    next: 'Înainte',
    close: 'Închide',
    missing: 'De completat:',
    phone: 'Telefon',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Adresă',
    hours: 'Program',
    map: 'Căutați adresa pe hartă',
    write: 'Scrieți-ne',
    legal: 'Date și politici',
    register: 'Registrul Comerțului',
    taxId: 'Cod unic de înregistrare',
    company: 'Firma',
    official: 'modarom.ro',
  },
  en: {
    skip: 'Skip to content',
    menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'another website' },
    home: 'Home',
    call: 'Call',
    otherLang: 'Română',
    otherShort: 'RO',
    external: 'another website',
    larger: 'see the large photo',
    of: 'of',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    missing: 'To be supplied:',
    phone: 'Phone',
    fax: 'Fax',
    email: 'E-mail',
    address: 'Address',
    hours: 'Opening hours',
    map: 'Find the address on a map',
    write: 'Write to us',
    legal: 'Company and policies',
    register: 'Trade Register no.',
    taxId: 'Tax ID',
    company: 'Company',
    official: 'modarom.ro',
  },
} as const
