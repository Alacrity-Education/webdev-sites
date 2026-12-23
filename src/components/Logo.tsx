import React from 'react'

/** The company's logo, redrawn from the small published picture. For light backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={375} src="/lera.svg" width={1220} />
)
