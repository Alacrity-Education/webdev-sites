import { Cabin } from 'next/font/google'

// latin-ext carries ș and ț. A humanist sans, close to the "un acoperiș sigur" line of the logo.
export const sans = Cabin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
