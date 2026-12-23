import { Barlow } from 'next/font/google'

// Drawn after road signs and machine plates; latin-ext carries ș and ț, and its digits line up in tables.
export const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--f-sans', display: 'swap' })
