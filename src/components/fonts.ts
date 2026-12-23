import { Sofia_Sans, Sofia_Sans_Condensed } from 'next/font/google'

// One superfamily: the condensed cut for titles, like the lettering on a crane girder, the normal one for text.
// latin-ext carries ș and ț.
export const text = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-text', display: 'swap' })
export const title = Sofia_Sans_Condensed({ subsets: ['latin', 'latin-ext'], variable: '--f-title', display: 'swap' })
