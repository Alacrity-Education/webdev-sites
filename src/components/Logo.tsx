import React from 'react'

/** The factory's logo, linked from valvery.ro. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={212} src="https://valvery.ro/images/fabrica.png" width={500} />
)
