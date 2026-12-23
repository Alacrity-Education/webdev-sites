import React from 'react'

/** A link to another site: an arrow, and a note for screen readers. */
export const Out: React.FC<{ href: string; note: string; children: React.ReactNode }> = ({ href, note, children }) => (
  <a href={href}>
    {children}
    <span aria-hidden="true">{'\u2060\u00a0↗'}</span>
    <span className="sr"> ({note})</span>
  </a>
)
