import { Hanken_Grotesk } from 'next/font/google'

// A plain grotesque, like the lettering of the logo. latin-ext carries ș, ț and ă.
export const sans = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
