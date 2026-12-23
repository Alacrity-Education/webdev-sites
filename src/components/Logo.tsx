import React from 'react'

const A: React.FC<{ color: string }> = ({ color }) => (
  <svg className={`logo-a logo-${color}`} viewBox="0 0 100 86">
    <path d="M50 0 100 86H0z" />
  </svg>
)

/** The company's wordmark, redrawn: both letters A are solid triangles, the first red, the second green. */
export const Logo: React.FC = () => (
  <span className="logo">
    <span className="sr">Paradox Service</span>
    <span aria-hidden="true">
      P<A color="red" />R<A color="green" />
      DOX SERVICE
    </span>
  </span>
)
