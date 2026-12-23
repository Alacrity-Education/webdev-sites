import React from 'react'

/** The company's logo, redrawn as vectors from its 233 px original. Made for dark backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={384} src="/tunef-crem.svg" width={1412} />
)
