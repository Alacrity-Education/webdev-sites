import { Libre_Franklin } from 'next/font/google'

// latin-ext carries ș and ț. The italic is for the page titles, slanted like the letters of the logo.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--f-sans', display: 'swap' })
