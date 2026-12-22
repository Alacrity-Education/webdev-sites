import React from 'react'

/** The institution's own mark (masks and lyre between curtains) and its name as text. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width="400" height="340" />
    <span>
      <b>Casa de Cultură</b> Rădăuți
    </span>
  </span>
)
