import React from 'react'

/** The company's logo, redrawn from its website. `light` is for the black footer. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="SOPREX INTERNATIONAL" className="logo" height={44} src={light ? '/logo-alb.svg' : '/logo.svg'} width={238} />
)
