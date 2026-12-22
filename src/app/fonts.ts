import { Fredoka, Nunito_Sans } from 'next/font/google'

// latin-ext carries ă, ș and ț.
const display = Fredoka({ subsets: ['latin', 'latin-ext'], variable: '--display', display: 'swap', weight: ['500', '600'] })
const text = Nunito_Sans({ subsets: ['latin', 'latin-ext'], variable: '--text', display: 'swap' })
export const fonts = `${display.variable} ${text.variable}`
