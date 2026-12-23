import { Montserrat, Source_Sans_3 } from 'next/font/google'

// latin-ext carries ș and ț. Montserrat has the letters of the logo; Source Sans is narrow enough for product names.
export const display = Montserrat({ subsets: ['latin', 'latin-ext'], variable: '--f-display', display: 'swap' })
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
