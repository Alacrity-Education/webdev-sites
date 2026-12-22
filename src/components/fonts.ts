import { Barlow_Semi_Condensed, Source_Sans_3 } from 'next/font/google'

// latin-ext carries ș and ț.
export const heading = Barlow_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: '600', variable: '--f-heading', display: 'swap' })
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
