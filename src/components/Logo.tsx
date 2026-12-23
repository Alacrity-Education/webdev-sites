import React from 'react'

/** The elk of the company's logo, traced from its site, beside the name in our type. */
export const Logo: React.FC = () => (
  <span className="logo">
    <svg aria-hidden="true" viewBox="0 0 1264 912">
      <use href="/elan.svg#elan" />
    </svg>
    <span>
      Depozit de lemn <b>Scandinav</b>
    </span>
  </span>
)
