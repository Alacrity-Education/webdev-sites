import React from 'react'

/** The company's logo: letters redrawn as a vector, the swirl enlarged from the logo on its site. `light` is for dark areas. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Copyland Service" className="logo" height={1170} src={light ? '/logo-alb.svg' : '/logo.svg'} width={1332} />
)
