import { Barlow } from 'next/font/google'

// The plain face of measuring tapes and pallet labels. latin-ext carries ő, ű, ș and ț.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
