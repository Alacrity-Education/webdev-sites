import { Albert_Sans } from 'next/font/google'

// latin-ext carries ș and ț.
export const sans = Albert_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
