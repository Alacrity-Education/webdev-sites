import { Nunito } from 'next/font/google'

// Rounded, like the letters of the logo. latin-ext carries ș and ț.
export const sans = Nunito({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700', '800'], variable: '--f-sans', display: 'swap' })
