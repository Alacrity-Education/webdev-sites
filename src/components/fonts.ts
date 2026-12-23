import { Barlow } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700', '800'], variable: '--f-sans', display: 'swap' })
