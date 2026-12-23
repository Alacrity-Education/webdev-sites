import { Source_Sans_3 } from 'next/font/google'

// Close to the lettering of the company's logo. latin-ext carries ș, ț and ă.
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
