import { Archivo } from 'next/font/google'

// latin-ext carries ș and ț. Archivo is close to the grotesque letters of the logo.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
