import React from 'react'

/** The company's logo, redrawn from its published picture; `dark` is the version for navy areas. */
export const Logo: React.FC<{ alt?: string; dark?: boolean }> = ({ alt = '', dark }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={50} src={dark ? '/celena-alb.svg' : '/celena.svg'} width={240} />
)
