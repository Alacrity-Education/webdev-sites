import { Urbanist } from 'next/font/google'

// Geometric, like the lettering of the company's logo. latin-ext carries ș, ț and ă.
export const sans = Urbanist({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
