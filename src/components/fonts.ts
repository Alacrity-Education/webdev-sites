import { Cabin } from 'next/font/google'

// One humanist family, close to the lettering of the company's logo; latin-ext carries ș and ț.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
