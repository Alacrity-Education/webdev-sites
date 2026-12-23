import React from 'react'

/** Usual bit diameters, as published: inches and millimetres. */
const BITS: [string, number][] = [
  ['5 1/8', 130],
  ['6', 152],
  ['6 1/2', 165],
  ['7 5/8', 194],
  ['8 1/2', 216],
  ['9 7/8', 251],
  ['12 1/4', 311],
  ['15', 381],
  ['16', 406],
  ['17 1/2', 444],
]

/** The site's motif: the holes seen from above, all to one scale and standing on one point. */
export const Rings: React.FC = () => (
  <svg aria-hidden="true" className="rings" viewBox="-230 -456 460 460">
    {[...BITS].reverse().map(([, mm]) => (
      <circle cx="0" cy={-mm / 2} key={mm} r={mm / 2} />
    ))}
  </svg>
)

export const SizeList: React.FC = () => (
  <dl className="sizes">
    {BITS.map(([inch, mm]) => (
      <div key={mm}>
        <dt>{mm} mm</dt>
        <dd>{inch}″</dd>
      </div>
    ))}
  </dl>
)
