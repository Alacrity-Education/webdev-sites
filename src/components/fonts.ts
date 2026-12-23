import { Jost } from 'next/font/google'

// The geometric letters of the company's wordmark. latin-ext carries ș and ț.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
