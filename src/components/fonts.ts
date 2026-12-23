import { Hanken_Grotesk } from 'next/font/google'

// One family, close to the lettering of the logo. latin-ext carries ș, ț and ă.
export const sans = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
