import React from 'react'

/** The gold crown of the institution's logo, traced into public/coroana.svg. */
export const Coroana: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 1466 826" aria-hidden="true" focusable="false">
    <use href="/coroana.svg#c" width="1466" height="826" />
  </svg>
)
