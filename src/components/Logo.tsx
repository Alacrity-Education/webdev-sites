import React from 'react'

/** The company's window and lettering, redrawn from its published logo and set side by side. For light backgrounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={128} src="/tf-lavanda.svg" width={640} />
)
