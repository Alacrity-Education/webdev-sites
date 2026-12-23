import { Jost } from 'next/font/google'

// One family, from the same geometric line of letters as the company's wordmark. latin-ext carries ș and ț.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--f-sans', display: 'swap' })
