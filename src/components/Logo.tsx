import React from 'react'

/** The company's logo, redrawn as vectors from its published picture. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={200} src="/sergio-impresa.svg" width={567} />
)
