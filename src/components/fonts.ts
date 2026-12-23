import { Archivo } from 'next/font/google'

// One sturdy sans for everything but the name. latin-ext carries ő and ű.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '700'], variable: '--f-sans', display: 'swap' })
