import React from 'react'

/** The company's logo, redrawn as vectors, without the small line of text under the name. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={292} src="/logo.svg" width={900} />
)
