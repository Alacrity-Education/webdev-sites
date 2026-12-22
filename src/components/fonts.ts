import { Figtree } from 'next/font/google'

// latin-ext carries ș and ț; without it they fall back to another font.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
