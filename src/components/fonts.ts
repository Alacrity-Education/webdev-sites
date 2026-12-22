import { Libre_Franklin } from 'next/font/google'

// latin-ext carries ș and ț; without it they fall back to another font.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
