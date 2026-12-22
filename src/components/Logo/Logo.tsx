import React from 'react'

/** The institution's logo. Colours come from CSS: --logo-main and --logo-iasi. */
export const Logo: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 5290 1490" aria-hidden="true" focusable="false">
    <use href="/ccs.svg#logo" />
  </svg>
)
