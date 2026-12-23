import React from 'react'

/** The company's logo, redrawn as vectors from the one on its website. `light` is for dark backgrounds. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Distrisan" className="logo" height="67" src={light ? '/logo-light.svg' : '/logo.svg'} width="183" />
)
