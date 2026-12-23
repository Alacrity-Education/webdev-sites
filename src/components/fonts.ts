import { Outfit } from 'next/font/google'

// A geometric sans, close to the lettering on the company's site. latin-ext carries ș and ț.
export const sans = Outfit({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--f-sans', display: 'swap' })
