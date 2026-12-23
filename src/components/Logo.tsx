import React from 'react'

/** The company's wordmark, white and yellow, always on its dark plate. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt={alt} height={60} src="/cazmetal.svg" width={271} />
  </span>
)
