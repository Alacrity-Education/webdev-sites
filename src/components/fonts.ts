import { Figtree } from 'next/font/google'

// latin-ext carries ș, ț and ă.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
