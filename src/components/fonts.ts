import { Jost } from 'next/font/google'

// Geometric letters close to those of the company's logo. latin-ext carries ș and ț.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
