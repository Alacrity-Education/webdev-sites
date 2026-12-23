import React from 'react'

/** The company's logo, as an SVG. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={158} src="/edilcom.svg" width={396} />
)
