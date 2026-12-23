import { Barlow } from 'next/font/google'

// Drawn after road signs and number plates. latin-ext carries ș and ț.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
