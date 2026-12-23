import { Archivo } from 'next/font/google'

// A sturdy grotesque, near the lettering of the company's logo. latin-ext carries ș, ț and ă.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
