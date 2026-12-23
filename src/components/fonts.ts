import { Sofia_Sans } from 'next/font/google'

// latin-ext carries ș and ț; its even digits suit ages and price columns.
export const sans = Sofia_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
