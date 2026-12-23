import React from 'react'

/** The company's published logo, redrawn as vector. For light backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={280} src="/floris-construct.svg" width={1600} />
)
