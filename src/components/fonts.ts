import { Schibsted_Grotesk } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Schibsted_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
