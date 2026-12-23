import React from 'react'

/** The company's horizontal logo, without the small tagline. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={45} src="/starcomtrading.svg" width={222} />
)
