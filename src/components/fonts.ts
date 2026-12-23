import { Libre_Franklin } from 'next/font/google'

// A grotesque close to the lettering of the company's logo; latin-ext carries ș and ț.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
