import { Figtree } from 'next/font/google'

// latin-ext carries ș and ț. Plain and geometric, close to the headings the firm uses.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
