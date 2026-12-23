import React from 'react'

/** The firm's mark, redrawn from its website: a grey chevron around a teal dot. The name beside it is text. */
export const Logo: React.FC<{ name: string }> = ({ name }) => (
  <>
    <svg aria-hidden="true" className="logo-mark" viewBox="0 0 60 64">
      <path d="M36 4 8 32l28 28" fill="none" stroke="#c4c9cc" strokeWidth="10" />
      <circle cx="42" cy="32" fill="#8fc7c7" r="16.500" />
    </svg>
    <b>
      <i>{name.slice(0, 2)}</i>
      {name.slice(2)}
    </b>
  </>
)
