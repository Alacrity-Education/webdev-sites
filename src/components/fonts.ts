import { Sofia_Sans } from 'next/font/google'

// latin-ext carries ș, ț and ă.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
