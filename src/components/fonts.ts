import { Blinker } from 'next/font/google'

// One family. Its squared curves echo the lettering of the company's name; latin-ext carries ș and ț.
export const sans = Blinker({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--f-sans', display: 'swap' })
