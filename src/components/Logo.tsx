import React from 'react'

/** The company's logo, traced from its website. `light` is for the blue footer. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="SistemGas" className="logo" height={49} src={light ? '/logo-alb.svg' : '/logo.svg'} width={144} />
)
