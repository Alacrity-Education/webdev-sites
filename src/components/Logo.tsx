import React from 'react'

/** The company's name beside the face of a flange, which is the motif of the site. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={64} src="/favicon.svg" width={64} />
    <span>
      <strong>PAVONE</strong> <span className="logo-second">IMPEX</span>
    </span>
  </span>
)
