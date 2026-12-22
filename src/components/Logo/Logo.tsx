import React from 'react'

/** The AH monogram, redrawn from the logo in the association's documents, and its name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width={468} height={515} />
    <span>
      Asociația
      <br />
      Heidenröslein
    </span>
  </span>
)
