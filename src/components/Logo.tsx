import React from 'react'

/** The company's plate with its lettering, redrawn from the published logo. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={276} src="/otel-hidraulic.svg" width={620} />
)
