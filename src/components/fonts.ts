import { Figtree } from 'next/font/google'

// latin-ext carries ș and ț. Round and even, like the letters of the logo.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
