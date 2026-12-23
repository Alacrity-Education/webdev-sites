import React from 'react'

/** The company's emblem, redrawn as a vector from its site, beside the name set in the page's own font. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" height={944} src="/tipocar.svg" width={700} />
    <span>
      <strong>Tipografia Tipocar</strong>
      <small>Carei, județul Satu Mare</small>
    </span>
  </span>
)
