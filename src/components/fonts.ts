import { Outfit } from 'next/font/google'

// One family, close to the round letters of the company's logo. latin-ext carries ș, ț and ă.
export const sans = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
