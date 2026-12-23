import React from 'react'

/** The company's logo, traced as a vector from its published picture. `light` is for dark backgrounds. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Kron ArhivLogic" className="logo" height={99} src={light ? '/logo-white.svg' : '/logo.svg'} width={250} />
)
