import { Figtree } from 'next/font/google'

// Round, even letters that sit well beside the "G" of the logo. latin-ext carries ș, ț and ă.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
