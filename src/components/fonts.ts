import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'

// One family: the condensed cut for headings goes with the tall lettering of the logo. latin-ext carries ș and ț.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const head = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-head', display: 'swap' })
