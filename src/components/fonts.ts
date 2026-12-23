import { Barlow } from 'next/font/google'

// latin-ext carries ș and ț. Its plain, even figures suit tables of sizes.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
