import site from '../../content/globals/site.json'

export const SITE_NAME = site.name
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const LANGUAGES = site.languages as ('ro' | 'en')[]

/** "0268 472 336" gives "tel:+40268472336". */
export const tel = (number: string) => `tel:${number.replace(/[^\d+]/g, '').replace(/^0/, '+40')}`
