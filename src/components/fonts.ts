import { Jost } from 'next/font/google'

// One geometric family, close to the "SERVICII DE FORAJ" lettering of the company's logo. latin-ext carries ș and ț.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
