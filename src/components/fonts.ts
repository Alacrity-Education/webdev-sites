import { Barlow } from 'next/font/google'

// latin-ext carries ș and ț. The plain, slightly round letters are close to those of the logo.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
