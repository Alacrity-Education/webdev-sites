import React from 'react'

/** The sign of the centre, redrawn from its banner: a cross with rounded ends, held by two crossed loops. */
const LOOP =
  'M147.400 611.500A834.500 345.200 28.060 0 1 1620.200 1396.500A834.500 345.200 28.060 0 1 147.400 611.500ZM246.200 604.300A711 265.200 27.490 0 0 1507.700 1260.900A711 265.200 27.490 0 0 246.200 604.300Z'
const CROSS = 'M780 94A560 560 0 0 1 1248 94V368H1523A560 560 0 0 1 1523 837H1248V1112A560 560 0 0 1 780 1112V837H505A560 560 0 0 1 505 368H780Z'

export const Sign: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="110 30 1808 1500">
    <g className="sign-loops" fillRule="evenodd">
      <path d={LOOP} />
      <path d={LOOP} transform="matrix(-1 0 0 1 2028 0)" />
    </g>
    <path className="sign-cross" d={CROSS} />
  </svg>
)
