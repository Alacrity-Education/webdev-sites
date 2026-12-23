import { Sofia_Sans, Sofia_Sans_Semi_Condensed } from 'next/font/google'

// One family in two widths, close to the lettering of technical drawings. latin-ext carries ș and ț.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const narrow = Sofia_Sans_Semi_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-narrow', display: 'swap' })
