import { IBM_Plex_Sans } from 'next/font/google'

// latin-ext carries ș and ț; its even digits suit ranges and data-sheet numbers.
export const sans = IBM_Plex_Sans({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
