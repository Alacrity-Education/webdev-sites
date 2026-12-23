import React from 'react'

/** The company's wordmark, redrawn from its published picture. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={49} src="/higiti.svg" width={150} />
)
