import React from 'react'

/** The company's published logo, resized; the area outside its outline is transparent. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={348} src="/images/nelson-sigla.webp" width={720} />
)
