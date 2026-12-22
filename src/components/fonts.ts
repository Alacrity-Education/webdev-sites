import { Barlow } from 'next/font/google'

// latin-ext carries ș and ț. The slanted black weight is for page titles only, like the letters of the logo.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
export const title = Barlow({ subsets: ['latin', 'latin-ext'], weight: '800', style: 'italic', variable: '--f-title', display: 'swap' })
