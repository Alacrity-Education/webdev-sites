import { Barlow, Barlow_Semi_Condensed } from 'next/font/google'

// latin-ext carries ș, ț and ă. next/font reads these calls literally: no shared options object.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
export const heads = Barlow_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['700'], variable: '--f-heads', display: 'swap' })
