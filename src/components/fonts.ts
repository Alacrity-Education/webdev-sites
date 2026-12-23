import { Figtree } from 'next/font/google'

// latin-ext carries ș and ț; its round letters are close to those of the logo.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '800'], variable: '--f-sans', display: 'swap' })
