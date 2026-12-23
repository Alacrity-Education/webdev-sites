import React from 'react'

/** The company's logo, redrawn from its website. `light` is for the dark footer. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="SFERA ID" className="logo" height={36} src={light ? '/logo-alb.svg' : '/logo.svg'} width={180} />
)
