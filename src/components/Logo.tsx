import React from 'react'

/** The firm's "eev" mark, redrawn as vectors from the picture on its own website. */
const E =
  'M58.5 57C28.9 116.7 27.1 192 62 256C-12.8 218.2 -11.7 98.7 58.5 57ZM249.5 40C290.9 59.4 309.3 92.1 315 136.5L282.5 136.5C282.3 101.7 274 66.4 249.5 40ZM259.5 136.5L91 136.5C89 214 127 263.5 187 263.5C232 263.5 271 236 288 194.5L304 194.5C281.9 253 244.5 289.3 179 289.5C102.5 289.7 65.6 236.5 61.3 165C50.5 -11.3 243.8 -34.8 259.5 136.5ZM95.5 109.5L223 109.5C216.1 18.2 102.8 23.4 95.5 109.5Z'
const V =
  'M674.5 20.5L734.5 23.5L891.5 265L878 288L741 78C722 49 703 31 674.5 24.5ZM762 23.5L844.5 20.5V25.5C813 37 812 56 832 87L905 193.5L960 103C985 61 979 41 938.5 25.5V20.5Q1002 26 1066 20.5V27C1043 32 1026 49 1008 78L906.5 243Z'

export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 1071 310">
    <path className="logo-red" d={E} fillRule="evenodd" />
    <path d={E} fillRule="evenodd" transform="translate(347)" />
    <path d={V} />
  </svg>
)

/** One letter of the mark. */
export const Letter: React.FC<{ letter: 'e' | 'v'; red?: boolean }> = ({ letter, red }) => (
  <svg aria-hidden="true" viewBox={letter === 'e' ? '7 0 309 310' : '674 0 393 310'}>
    <path className={red ? 'logo-red' : undefined} d={letter === 'e' ? E : V} fillRule="evenodd" />
  </svg>
)
