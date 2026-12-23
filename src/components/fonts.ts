import { Cabin } from 'next/font/google'

// Close to the lettering of the logo. latin-ext carries ș, ț and ă.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
