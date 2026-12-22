import { Barlow } from 'next/font/google'

// latin-ext carries ș and ț. Plain letters, like those on road and railway signs.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
