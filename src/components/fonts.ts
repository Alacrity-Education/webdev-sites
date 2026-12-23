import { Encode_Sans } from 'next/font/google'

// One family. Its condensed cut in the headings recalls the narrow, heavy letters of the logo. latin-ext carries ș and ț.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
