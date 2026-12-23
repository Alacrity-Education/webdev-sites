import React from 'react'

/** The company's globe, redrawn from its logo, beside its name; the white one is for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={108} src={white ? '/luxcon-alb.svg' : '/luxcon.svg'} width={120} />
    <span>
      LUXCON <span>CARPATI</span>
    </span>
  </span>
)
