import React from 'react'

/** The seal from the firm's site and labels, resized, with its two names. */
export const Logo: React.FC<{ seal?: boolean }> = ({ seal = true }) => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {seal && <img alt="" height={178} src="/images/sigiliu-natural.webp" width={224} />}
    <span>
      <strong>Carmita Classic</strong>
      <span>Green Natural Oil</span>
    </span>
  </span>
)
