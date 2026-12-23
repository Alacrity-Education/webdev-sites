import { Barlow, Barlow_Semi_Condensed } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--f-sans', display: 'swap' })
export const condensed = Barlow_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--f-head', display: 'swap' })
