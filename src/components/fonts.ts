import { Cabin } from 'next/font/google'

// A humanist sans, calm next to the calligraphic logo. latin-ext carries ș and ț.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
