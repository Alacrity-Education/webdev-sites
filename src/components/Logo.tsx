import React from 'react'

/** A provisional mark, the abacus of the front page made small, beside the name in text. */
export const Logo: React.FC<{ name: string }> = ({ name }) => (
  <>
    <svg aria-hidden="true" className="logo-mark" viewBox="0 0 64 64">
      <rect fill="#538136" height="64" rx="12" width="64" />
      <path d="M0 21h64M0 43h64" stroke="#86ab6b" strokeWidth="3" />
      <g fill="#9bc336">
        <rect height="18" rx="5" width="11" x="9" y="12" />
        <rect height="18" rx="5" width="11" x="44" y="12" />
        <rect height="18" rx="5" width="11" x="31" y="34" />
        <rect height="18" rx="5" width="11" x="44" y="34" />
      </g>
      <rect fill="#fff" height="18" rx="5" width="11" x="22" y="12" />
    </svg>
    <b>{name}</b>
  </>
)
