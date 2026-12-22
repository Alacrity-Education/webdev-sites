import { Libre_Franklin } from 'next/font/google'

// One family, close to the lettering of the menu on the company's own site. latin-ext carries ș and ț.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
