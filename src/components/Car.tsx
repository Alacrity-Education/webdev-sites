import React from 'react'

const glass = {
  parbriz: ['M89 52 124 25h11l-31 27z'],
  laterale: ['M112 52 141 26h27v26z', 'M175 26h27l17 26h-44z'],
  luneta: ['M210 25h7q3 0 5 2l24 25h-15z'],
}
export type Part = keyof typeof glass

/** A car seen from the side, facing left, with one kind of glass filled in. */
export const Car = ({ part }: { part: Part }) => (
  <svg aria-hidden="true" className="car" viewBox="10 8 300 108">
    <path
      d="M46 92H20q-8 0-8-8V74q0-11 12-13l58-10 37-30q5-4 12-4h85q9 0 15 6l28 28 34 4q14 2 14 14v15q0 8-8 8h-25M94 92h131"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="4"
    />
    <circle cx="70" cy="92" fill="none" r="18" stroke="currentColor" strokeWidth="4" />
    <circle cx="250" cy="92" fill="none" r="18" stroke="currentColor" strokeWidth="4" />
    {(Object.keys(glass) as Part[]).flatMap((k) =>
      glass[k].map((d) => <path className={k === part ? 'on' : 'off'} d={d} key={d} />),
    )}
  </svg>
)
