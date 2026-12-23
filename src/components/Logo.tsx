import React from 'react'

/** The company's logo, traced from its published picture. `light` is for dark backgrounds. */
export const Logo: React.FC<{ alt?: string; light?: boolean }> = ({ alt = '', light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={52} src={light ? '/ultrafactor-alb.svg' : '/ultrafactor.svg'} width={183} />
)
