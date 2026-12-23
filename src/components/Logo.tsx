import React from 'react'

/** The firm's published logo, made smaller. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={278} src="/images/biofresh-banat-sigla.webp" width={480} />
)
