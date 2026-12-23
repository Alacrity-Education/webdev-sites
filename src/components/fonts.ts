import { Archivo } from 'next/font/google'

// One plain family. latin-ext carries ș, ț and ă.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
