import React from 'react'

/** The company's winged emblem, redrawn from its published logo, with the name beside it. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={486} src="/gas-emblem.svg" width={1372} />
    <span>
      General Aviation <span>Services</span>
    </span>
  </span>
)
