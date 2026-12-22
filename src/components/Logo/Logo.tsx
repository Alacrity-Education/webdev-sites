import React from 'react'

/** The association's emblem (traced from its published logo) and its short name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/sigla.svg" alt="" width={420} height={384} />
    <span>ASPTMR</span>
  </span>
)
