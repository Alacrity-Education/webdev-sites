import { Titillium_Web } from 'next/font/google'

// latin-ext carries ș and ț. Square, open letters, close to those of the logo.
export const sans = Titillium_Web({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
