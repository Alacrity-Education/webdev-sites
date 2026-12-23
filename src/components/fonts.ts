import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'

// Condensed bold headings, as on the company's own menu. latin-ext carries ș, ț and ă.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const condensed = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-cond', display: 'swap' })
