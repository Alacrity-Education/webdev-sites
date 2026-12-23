import { Figtree } from 'next/font/google'

// Round and plain, close to the lettering of the company's logo. latin-ext carries ș and ț.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
