import React from 'react'

/** The company's logo, redrawn as SVG: the mark beside the lettering in the bar, above it on the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={alt}
    className="logo"
    height={light ? 652 : 429}
    src={light ? '/logo-alb.svg' : '/logo.svg'}
    width={light ? 1032 : 1830}
  />
)
