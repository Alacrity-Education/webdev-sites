import { Titillium_Web } from 'next/font/google'

// Squared letters close to the logo's. latin-ext carries ș and ț.
export const sans = Titillium_Web({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
