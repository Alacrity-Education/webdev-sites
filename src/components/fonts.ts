import { Anek_Latin } from 'next/font/google'

// One family. Headings use its narrow cut, close to the lettering of the company's logo. latin-ext carries ș and ț.
export const sans = Anek_Latin({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
