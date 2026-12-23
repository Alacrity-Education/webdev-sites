import { Saira } from 'next/font/google'

// latin-ext carries ș and ț. Saira has the squared curves of the letters in the logo.
export const sans = Saira({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
