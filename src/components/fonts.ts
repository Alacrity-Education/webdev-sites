import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'

// latin-ext carries ș and ț. The condensed cut of the same family, for headings and codes, is close to the logo's letters.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const condensed = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-cond', display: 'swap' })
