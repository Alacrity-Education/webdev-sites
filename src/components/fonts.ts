import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'

// One family in two widths. The condensed headings answer the logo's narrow, heavy letters; latin-ext has ș and ț.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const condensed = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-cond', display: 'swap' })
