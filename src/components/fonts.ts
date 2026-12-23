import { Barlow, Barlow_Semi_Condensed } from 'next/font/google'

// latin-ext carries ș and ț. The semi-condensed cut gives the headings the narrow letters of the logo.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
export const narrow = Barlow_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--f-narrow', display: 'swap' })
