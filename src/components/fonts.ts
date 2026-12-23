import { Overpass } from 'next/font/google'

// Drawn after the letters of road signs, for a product that ends up in roads. latin-ext carries ș and ț.
export const sans = Overpass({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
