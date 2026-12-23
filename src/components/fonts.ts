import { Sofia_Sans, Sofia_Sans_Semi_Condensed } from 'next/font/google'

// Two widths of one family. latin-ext carries ș and ț; the figures are lining and even, for the tables.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const narrow = Sofia_Sans_Semi_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-narrow', display: 'swap' })
