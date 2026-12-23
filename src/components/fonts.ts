import { Merriweather_Sans, Raleway } from 'next/font/google'

// The two families the company already uses: Raleway for its name, Merriweather Sans for text.
// latin-ext carries ș and ț.
export const display = Raleway({ subsets: ['latin', 'latin-ext'], weight: ['800'], variable: '--f-display', display: 'swap' })
export const sans = Merriweather_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
