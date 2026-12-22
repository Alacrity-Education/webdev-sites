import React from 'react'

/** The company's logo, redrawn as lines from the picture on its site. */
export const Logo: React.FC<{ alt?: string }> = ({ alt }) => (
  <svg aria-hidden={alt ? undefined : true} aria-label={alt} className="logo" role={alt ? 'img' : undefined} viewBox="0 0 1551 240">
    <use href="/siegfried.svg#logo" />
  </svg>
)
