import { Archivo } from 'next/font/google'

// The width axis gives the headings the broad stance of "FENSTER SYSTEM" in the logo. latin-ext carries ș, ț, ő and ű.
export const sans = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--f-sans', display: 'swap' })
