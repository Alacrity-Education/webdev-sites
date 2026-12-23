import { Barlow } from 'next/font/google'

// One family. latin-ext carries ș, ț and ă.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
