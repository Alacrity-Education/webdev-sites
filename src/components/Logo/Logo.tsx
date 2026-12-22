import React from 'react'

/** The federation's emblem, cut out of its letterhead, and its name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.webp" alt="" width={448} height={473} />
    <span className="logo__name">
      <strong>FRPS</strong>
      <span>Federația Română de Pescuit Sportiv</span>
    </span>
  </span>
)
