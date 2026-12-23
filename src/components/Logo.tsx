import React from 'react'

/** The company's sign, redrawn as a vector, with its name beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={640} src="/logo.svg" width={1160} />
    <strong>A&amp;V Global</strong>
  </span>
)
