import { Source_Sans_3 } from 'next/font/google'

// A plain humanist sans, close in build to the "Danido" of the logo. latin-ext carries ș, ț and ă.
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
