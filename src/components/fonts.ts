import { Hanken_Grotesk } from 'next/font/google'

// latin-ext carries ș and ț. A plain grotesque, close to the letters of the logo.
export const sans = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
