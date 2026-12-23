import { Source_Sans_3 } from 'next/font/google'

// One family, close to the lettering of the logo. latin-ext carries ș and ț.
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
