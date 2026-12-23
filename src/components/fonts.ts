import { Fira_Sans } from 'next/font/google'

// A humanist sans, close to the letters of the logo; latin-ext carries ș and ț.
export const sans = Fira_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600'], variable: '--f-sans', display: 'swap' })
