import { Rubik } from 'next/font/google'

// latin-ext carries ș and ț. Broad and slightly rounded, legible in short rows.
export const sans = Rubik({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
