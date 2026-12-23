import { Libre_Franklin } from 'next/font/google'

// A plain grotesque beside the logo's heavy slanted letters. latin-ext carries ș, ț and ă.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--f-sans', display: 'swap' })
