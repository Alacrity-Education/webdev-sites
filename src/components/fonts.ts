import { Fira_Sans, Fira_Sans_Condensed } from 'next/font/google'

// latin-ext carries ș and ț. The condensed cut echoes the narrow letters of the company's name in its logo.
export const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--f-sans', display: 'swap' })
export const condensed = Fira_Sans_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['600'], variable: '--f-head', display: 'swap' })
