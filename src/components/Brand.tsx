import React from 'react'

/** The name in type, over a line of road markings. */
export const Brand: React.FC<{ name: string; kind: string }> = ({ name, kind }) => (
  <span className="brand-name">
    <strong>{name}</strong>
    <span>{kind}</span>
  </span>
)
