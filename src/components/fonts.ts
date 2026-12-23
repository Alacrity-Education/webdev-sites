import { Archivo } from 'next/font/google'

// latin-ext carries ș and ț. Sturdy, for a firm that works in halls and on facades.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
