import { Barlow } from 'next/font/google'

// Plain industrial letters, clear at the size of a print on a box. latin-ext carries ș and ț.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
