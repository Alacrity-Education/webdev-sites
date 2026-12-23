import { Montserrat } from 'next/font/google'

/** Close to the lettering of the company's logo. latin-ext carries ș and ț. */
export const sans = Montserrat({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
