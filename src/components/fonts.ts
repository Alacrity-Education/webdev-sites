import { Barlow } from 'next/font/google'

// A road-sign face: plain, narrow enough for long tables. latin-ext carries ș and ț.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
