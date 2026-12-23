import { Figtree } from 'next/font/google'

// latin-ext carries ș and ț; its even digits suit codes and prices.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
