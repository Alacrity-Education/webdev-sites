import { Hanken_Grotesk } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
