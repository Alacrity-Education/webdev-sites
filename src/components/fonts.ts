import { Jost } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Jost({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--f-sans', display: 'swap' })
