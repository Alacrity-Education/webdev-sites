import { Urbanist } from 'next/font/google'

// One geometric family, close to the round letters of the company's logo. latin-ext carries ș and ț.
export const sans = Urbanist({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
