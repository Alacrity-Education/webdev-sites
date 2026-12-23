import React from 'react'

/** The company's logo, redrawn as SVG from the published PNG; `light` for the dark footer. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={111} src={light ? '/consrep-alb.svg' : '/consrep.svg'} width={247} />
)
