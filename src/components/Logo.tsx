import React from 'react'

/** The company's published logo, redrawn as vectors. For white backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={56} src="/mecfil.svg" width={205} />
)
