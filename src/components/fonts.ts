import { Archivo } from 'next/font/google'

// A plain grotesque, close to the heavy lettering of the company's emblem. latin-ext carries ș, ț and ă.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
