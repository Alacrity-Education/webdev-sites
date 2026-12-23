import { Asap } from 'next/font/google'

// Rounded corners, like the letters of the logo. latin-ext carries ș, ț, ő and ű.
export const sans = Asap({ subsets: ['latin', 'latin-ext'], variable: '--f-sans', display: 'swap' })
