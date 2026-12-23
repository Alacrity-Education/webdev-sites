import React from 'react'

/** The company's logo, redrawn as a vector. It takes the colour of the text around it. */
export const Logo: React.FC<{ alt?: string }> = ({ alt }) => (
  <svg aria-hidden={alt ? undefined : true} aria-label={alt} className="logo" fill="currentColor" height="58" role={alt ? 'img' : undefined} viewBox="0 0 269 58" width="269">
    <use href="/logo.svg#logo" />
  </svg>
)
