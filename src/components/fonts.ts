import { Libre_Franklin, Roboto_Slab } from 'next/font/google'

// latin-ext carries ș and ț. The slab serif of the headings goes with the lettering of the firm's logo.
const text = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
const slab = Roboto_Slab({ subsets: ['latin', 'latin-ext'], variable: '--f-slab', display: 'swap' })
export const fonts = `${text.variable} ${slab.variable}`
