import { Overpass } from 'next/font/google'

// Drawn after the lettering of motorway signs. latin-ext carries ș, ț and ă.
export const sans = Overpass({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '800'], variable: '--f-sans', display: 'swap' })
