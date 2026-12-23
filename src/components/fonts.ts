import { Source_Sans_3 } from 'next/font/google'

// latin-ext carries ș and ț. The company sets its headings in Myriad; this is the closest open face.
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
