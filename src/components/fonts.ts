import { Barlow, Gelasio } from 'next/font/google'

// latin-ext carries ș, ț and ă.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
/** Only for the company's name. */
export const serif = Gelasio({ subsets: ['latin'], weight: ['600'], variable: '--f-name', display: 'swap' })
