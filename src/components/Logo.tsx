import React from 'react'

/** The company's name as it is lettered on its own site: yellow, with a black edge. Made for dark backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={220} src="/fiade.svg" width={1427} />
)
