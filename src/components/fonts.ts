import { Outfit, PT_Sans } from 'next/font/google'

// latin-ext carries ș and ț. Outfit has the round, even letters of the logo; PT Sans is the company's own text face.
export const head = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--f-head', display: 'swap' })
export const text = PT_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], variable: '--f-text', display: 'swap' })
