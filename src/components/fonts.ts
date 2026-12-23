import { Roboto_Flex } from 'next/font/google'

// The company's own family. Its narrow cut, for headings, goes with the lettering of the logo. latin-ext carries ș and ț.
export const sans = Roboto_Flex({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
