import { Ysabeau_Office } from 'next/font/google'

// latin-ext carries ș and ț; the Office version has figures of full height, for phone numbers and tables.
export const sans = Ysabeau_Office({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
