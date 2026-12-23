import { Fira_Sans, Grenze } from 'next/font/google'

// Fira Sans for text and figures. Grenze, half roman and half blackletter, for headings: it answers the lettering of the logo.
// latin-ext carries ș and ț.
export const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--f-sans', display: 'swap' })
export const display = Grenze({ subsets: ['latin', 'latin-ext'], weight: ['600'], variable: '--f-display', display: 'swap' })
