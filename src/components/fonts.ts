import { Jost } from 'next/font/google'

// One geometric family, close to the lettering of the company's banner. latin-ext carries ș, ț and ă.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
