import React from 'react'

export type SymbolName = 'pneumatic' | 'hydraulic' | 'electronic'

/** Signs from circuit diagrams: an outlined triangle for compressed air, a filled one for oil, a diode for electronics. */
export const Symbol: React.FC<{ name: SymbolName }> = ({ name }) => (
  <svg aria-hidden="true" className="symbol" fill="none" height="40" stroke="currentColor" strokeWidth="3" viewBox="0 0 64 40" width="64">
    <path d="M0 20h16M48 20h16" />
    <path d="M17 5v30l30-15z" fill={name === 'hydraulic' ? 'currentColor' : 'none'} strokeLinejoin="round" />
    {name === 'electronic' && <path d="M48 4v32" />}
  </svg>
)
