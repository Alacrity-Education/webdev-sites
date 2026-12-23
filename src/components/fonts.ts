import { Cabin } from 'next/font/google'

// Close to the letters in the emblem. latin-ext carries ș and ț.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
