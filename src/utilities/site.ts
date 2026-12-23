import site from '../../content/globals/site.json'

export const SITE_NAME = site.name
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** "0700 000 000" gives "tel:+40700000000". */
export const tel = (number: string) => `tel:${number.replace(/[^\d+]/g, '').replace(/^0/, '+40')}`

/** The day of the build in Romania, used until the browser knows better. */
export const today = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Bucharest' }).format(new Date())
