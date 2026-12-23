import { Kanit, Source_Sans_3 } from 'next/font/google'

// latin-ext carries ș, ț and ă. Kanit's heavy italic is close to the letters of the company's sign: titles only.
export const display = Kanit({ subsets: ['latin', 'latin-ext'], weight: ['600'], style: ['italic'], variable: '--f-display', display: 'swap' })
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
