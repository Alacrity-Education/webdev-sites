import { Source_Sans_3, Zilla_Slab } from 'next/font/google'

// Headings and figures: a slab like the lettering of the logo. Text: a plain sans. latin-ext carries ș and ț.
export const slab = Zilla_Slab({ subsets: ['latin', 'latin-ext'], weight: ['600', '700'], variable: '--f-slab', display: 'swap' })
export const sans = Source_Sans_3({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
