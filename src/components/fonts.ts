import { Encode_Sans } from 'next/font/google'

// One family, the one the lettering of the redrawn logo is based on. The width axis gives headings its wide forms.
export const sans = Encode_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
