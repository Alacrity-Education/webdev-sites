import { Overpass } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
