import { Commissioner } from 'next/font/google'

// One family, close to the open capitals of the logo; latin-ext carries ș, ț and ă.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
