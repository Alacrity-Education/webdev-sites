import { Nunito } from 'next/font/google'

// Rounded, like the letters of the logo. latin-ext carries ș and ț.
export const sans = Nunito({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
