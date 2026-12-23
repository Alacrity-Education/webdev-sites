import { Overpass } from 'next/font/google'

// Drawn after road signs. latin-ext carries ș and ț; without it they fall back to another font.
export const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
