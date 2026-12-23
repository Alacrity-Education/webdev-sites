import { Open_Sans } from 'next/font/google'

// latin-ext carries ő and ű. The width axis narrows the headings, like the letters of the logo.
export const sans = Open_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
