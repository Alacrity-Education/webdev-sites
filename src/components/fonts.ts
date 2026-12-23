import { Source_Sans_3, Zilla_Slab } from 'next/font/google'

// latin-ext carries ș and ț. The slab serif of the titles comes from the logo's lettering.
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--f-sans', display: 'swap' })
export const slab = Zilla_Slab({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--f-slab', display: 'swap' })
