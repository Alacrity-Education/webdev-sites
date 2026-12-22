import site from '../../content/globals/site.json'

export const SITE_NAME = site.name
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

/** "07xx xxx xxx" gives "tel:+407xxxxxxxx". */
export const tel = (number: string) => `tel:${number.replace(/[^\d+]/g, '').replace(/^0/, '+40')}`
