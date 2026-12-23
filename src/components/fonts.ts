import { Schibsted_Grotesk } from 'next/font/google'

// One family for everything. latin-ext carries ș, ț and ă.
export const sans = Schibsted_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
