import { Cabin } from 'next/font/google'

// One humanist family, close to the lettering of the logo. latin-ext carries ș and ț.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
