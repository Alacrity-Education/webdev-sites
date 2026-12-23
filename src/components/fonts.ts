import { Encode_Sans } from 'next/font/google'

// One family for text and headings; latin-ext carries ș and ț.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
