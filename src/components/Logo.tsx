import React from 'react'

/** Half of the company's mark: a black fin with a red edge. The other half is the same, turned around. */
const Half: React.FC<{ turned?: boolean }> = ({ turned }) => (
  <g transform={turned ? 'rotate(180 183 207)' : undefined}>
    <path className="mark-fin" d="M2 199q0 6 6 6h164C120 160 125 90 165 14 75 25 5 100 2 199z" />
    <path className="mark-edge" d="M165 14C125 90 120 160 172 205h26C140 150 150 80 192 2c-7 6-17 10-27 12z" />
  </g>
)

export const Mark: React.FC = () => (
  <svg aria-hidden="true" className="mark" viewBox="0 0 366 414">
    <Half />
    <Half turned />
  </svg>
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Mark />
    <span>Sharks Security</span>
  </span>
)
