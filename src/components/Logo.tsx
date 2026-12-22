import React from 'react'

/** The company's logo, redrawn: the ring beside the lettering, so that it stays legible in the bar. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={440} src={light ? '/logo-alb.svg' : '/logo.svg'} width={2036} />
)
