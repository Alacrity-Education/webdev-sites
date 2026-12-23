import { Commissioner } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
