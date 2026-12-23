import { Libre_Franklin } from 'next/font/google'

// latin-ext carries ș, ț and ă.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
