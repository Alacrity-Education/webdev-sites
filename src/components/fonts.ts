import { Libre_Franklin } from 'next/font/google'

// One family, a descendant of the grotesques of letterpress shops. latin-ext carries ș and ț.
export const sans = Libre_Franklin({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
