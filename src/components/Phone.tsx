import React from 'react'

export const Phone: React.FC<{ number: string; href: string }> = ({ number, href }) => (
  <a className="nowrap" href={`tel:${href}`}>
    {number}
  </a>
)
