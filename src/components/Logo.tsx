import React from 'react'

/** The company's wordmark: "Tama" in white, "Zol" in lime. Only for the green grounds. */
export const Logo: React.FC<{ alt?: string }> = ({ alt }) => (
  <span className="logo">
    <span aria-hidden={alt ? true : undefined}>
      Tama<b>Zol</b>
    </span>
    {alt && <span className="sr">{alt}</span>}
  </span>
)
