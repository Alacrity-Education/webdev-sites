import React from 'react'

/** The company's logo, redrawn from its published picture: the red roof over the grey name. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={150} src="/karpat-fa.svg" width={340} />
)
