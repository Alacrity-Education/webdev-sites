import { Open_Sans, Saira_Semi_Condensed } from 'next/font/google'

// The company's wordmark is set in Open Sans Bold, so the text uses the same family.
export const sans = Open_Sans({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
// Headings and model names: squared letters, like those stamped on a machine's data plate.
export const plate = Saira_Semi_Condensed({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--f-plate', display: 'swap' })
