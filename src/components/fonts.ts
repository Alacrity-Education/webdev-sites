import { Alegreya, Figtree } from 'next/font/google'

// latin-ext carries ș and ț. The serif is close to the lettering of the firm's labels.
export const sans = Figtree({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
export const serif = Alegreya({ subsets: ['latin', 'latin-ext'], variable: '--f-serif', display: 'swap' })
