import React from 'react'

/** The company's logo. The lettering takes the text colour, so it works on white and on black. */
export const Logo: React.FC<{ alt?: string }> = ({ alt }) => (
  <svg aria-hidden={alt ? undefined : true} aria-label={alt} className="logo" height={80} role={alt ? 'img' : undefined} viewBox="0 0 145.379 79.699" width={145}>
    <use href="/logo.svg#logo" />
  </svg>
)
