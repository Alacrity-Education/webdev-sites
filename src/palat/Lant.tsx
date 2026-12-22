import React from 'react'

const FIGURI = ['albastru', 'rosu', 'verde', 'galben', 'roz']

/** One paper doll in an 80-wide tile; the arms reach both edges so a row links up. */
const Figura: React.FC<{ x: number; fusta: boolean; culoare: string }> = ({ x, fusta, culoare }) => (
  <g transform={`translate(${x} 0)`} className={`figura figura-${culoare}`}>
    <circle cx="40" cy="18" r="15" />
    <path d="M0 34C14 50 28 48 40 46s26 4 40-12" className="figura-linie" />
    {fusta ? (
      <>
        <path d="M31 42h18l17 44a5 5 0 01-5 7H19a5 5 0 01-5-7z" />
        <path d="M32 90v22M48 90v22" className="figura-linie" />
      </>
    ) : (
      <>
        <path d="M27 42h26v42H27z" />
        <path d="M33 80l-10 32M47 80l10 32" className="figura-linie" />
      </>
    )}
  </g>
)

/** The five linked figures of the institution's logo, redrawn as cut paper. */
export const Lant: React.FC<{ figuri: number; className?: string }> = ({ figuri, className }) => (
  <svg viewBox={`0 0 ${figuri * 80} 119`} className={className} aria-hidden="true" focusable="false">
    {Array.from({ length: figuri }, (_, i) => (
      <Figura key={i} x={i * 80} fusta={i % 2 === 1} culoare={FIGURI[i % FIGURI.length]} />
    ))}
  </svg>
)
