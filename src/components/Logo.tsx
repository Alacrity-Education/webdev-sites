import React from 'react'

/** The company's mark, a roll of waterproofing membrane, redrawn from its site; the white one is for the footer. */
export const Logo: React.FC<{ white?: boolean }> = ({ white }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={236} src={white ? '/arnold-alb.svg' : '/arnold.svg'} width={667} />
    ARNOLD
  </span>
)
