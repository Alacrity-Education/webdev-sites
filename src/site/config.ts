export const SITE_NAME = 'Caucci'
export const OFFICIAL_URL = 'https://caucci.ro/'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://caucci.webdev.alacrity.ro'
/** 0314 326 018 -> tel:+40314326018 */
export const tel = (n: string) => `tel:+4${n.replace(/\s/g, '')}`
