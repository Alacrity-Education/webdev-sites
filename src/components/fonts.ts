import { Commissioner } from 'next/font/google'

// latin-ext carries ș and ț. A variable font, so every weight is in one file.
export const sans = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
