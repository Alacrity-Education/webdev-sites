import { Encode_Sans } from 'next/font/google'

// One family. Its wide cut for headings goes with the wide lettering of the logo. latin-ext carries ș and ț.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
