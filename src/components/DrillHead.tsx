import React from 'react'

/** The drill head that ends the upper bar of the "E" in the logo, pointing along +x with its tip at 0,0. */
export const DrillHead: React.FC<{ transform: string }> = ({ transform }) => (
  <g className="head" transform={transform}>
    <path d="M-66 -9h6l-4 18h-6zM-54 -9h9l-4 18h-9zM-39 -9h25L0 0-15 9h-28z" />
  </g>
)
