import React from 'react'

export const Address: React.FC<{ lines: string[] }> = ({ lines }) => (
  <address>
    {lines.map((l) => (
      <span className="line" key={l}>
        {l.replace('nr. ', 'nr. ')}
      </span>
    ))}
  </address>
)
