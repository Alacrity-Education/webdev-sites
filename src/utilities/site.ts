import site from '../../content/globals/site.json'
import type { Lang } from '@/types'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const LANGUAGES: Lang[] = ['hu', 'ro', 'en']
export const siteName = (lang: Lang) => site[lang].name

/** "0745 180 649" gives "tel:+40745180649". */
export const tel = (number: string) => `tel:${number.replace(/[^\d+]/g, '').replace(/^0/, '+40')}`
