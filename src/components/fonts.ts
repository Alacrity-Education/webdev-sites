import { Libre_Franklin } from 'next/font/google'

// latin-ext carries ș and ț. Libre Franklin is close to the letters of the logo.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
