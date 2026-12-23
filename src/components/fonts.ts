import { IBM_Plex_Sans } from 'next/font/google'

// One family, drawn for technical text: its figures and Ø stay clear in tables of sizes. latin-ext carries ș and ț.
export const sans = IBM_Plex_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600'], variable: '--f-sans', display: 'swap' })
