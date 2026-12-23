import React from 'react'

/** The company's logo, redrawn as SVG from the published picture. For light backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={440} src="/sanco.svg" width={1152} />
)
