import { Figtree } from 'next/font/google'

// latin-ext carries ș and ț. Round and open, like the globe and the petals.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
