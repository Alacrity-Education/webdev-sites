import { Hanken_Grotesk } from 'next/font/google'

// A plain grotesque close to the lettering of the logo. latin-ext carries ă, ș and ț.
export const sans = Hanken_Grotesk({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
