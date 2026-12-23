import { Lexend } from 'next/font/google'

// One family, with round open letters like the lettering of the logo. latin-ext carries ș and ț.
export const sans = Lexend({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
