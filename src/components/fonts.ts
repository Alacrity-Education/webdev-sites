import { Outfit } from 'next/font/google'

// Round and even, close to the lettering of the logo; latin-ext carries ș and ț.
export const sans = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
