import { Encode_Sans } from 'next/font/google'

// latin-ext carries ș and ț. The width axis gives the wider letters of titles and of the wordmark.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
