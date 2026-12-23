import { Albert_Sans } from 'next/font/google'

// latin-ext carries ș and ț. One family for everything.
export const sans = Albert_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
