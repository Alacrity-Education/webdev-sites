import { Archivo } from 'next/font/google'

// latin-ext carries ș and ț. The heavy italic of the titles echoes the logo.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], variable: '--f-sans', display: 'swap' })
