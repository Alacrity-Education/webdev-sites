import React from 'react'

/** The building from the institution's logo, redrawn as a vector, and its name as text. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width="805" height="895" />
    <span>
      <b>Casa de Cultură</b> „Mihail Sadoveanu” Pașcani
    </span>
  </span>
)
