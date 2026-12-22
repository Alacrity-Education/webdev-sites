import React from 'react'

/** The company's logo, redrawn from the picture on its website without the thin outline around it. */
export const Logo: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Romcco" className="logo" height={52} src="/romcco.svg" width={173} />
)
