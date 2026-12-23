import { Archivo } from 'next/font/google'

// A heavy grotesque close to the logo's own letters; latin-ext carries ș and ț.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
