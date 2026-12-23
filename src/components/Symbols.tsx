import React from 'react'

/** Symbols from electrical single-line diagrams, drawn as strokes (.sym in globals.css). */
export type SymbolName = 'lamp' | 'motor' | 'board' | 'meter'

const SHAPES: Record<SymbolName, React.ReactNode> = {
  // light point: installations
  lamp: (
    <>
      <circle cx="36.5" cy="36.5" r="35" />
      <path d="M12 12l49 49M61 12 12 61" />
    </>
  ),
  // motor: automation and drives
  motor: (
    <>
      <circle cx="36.5" cy="36.5" r="35" />
      <path d="M22.5 44V20l14 14 14-14v24M25 56q5.75-8 11.5 0t11.5 0" />
    </>
  ),
  // distribution board: a bar with three outgoing circuits
  board: <path d="M1.5 1.5h70v70h-70zM13 22h47M20.5 22v32M36.5 22v32M52.5 22v32" />,
  // energy meter
  meter: <path d="M1.5 1.5h70v70h-70zM1.5 19h70M11 32v27M21 41 11 50l10 9M27 32l5 27 5.5-19 5.5 19 5-27M54 32v27M54 48q0-8 4.5-8 4.5 0 4.5 6v13" />,
}

export const Sym: React.FC<{ name: SymbolName; size?: number }> = ({ name, size = 73 }) => (
  <svg aria-hidden="true" className="sym" height={size} viewBox="0 0 73 73" width={size}>
    {SHAPES[name]}
  </svg>
)

/** Circuit breaker, for a circuit that runs downwards. `side` turns it for one that runs to the right. */
export const Breaker: React.FC<{ side?: boolean }> = ({ side }) => (
  <svg aria-hidden="true" className="sym" height={side ? 25 : 48} viewBox={side ? '0 -0.5 48 25' : '-0.5 0 25 48'} width={side ? 48 : 25}>
    <path d="M12 0v12M7 7l10 10M17 7 7 17M12 48V36L3 15" transform={side ? 'matrix(0 1 1 0 0 0)' : undefined} />
  </svg>
)

/** Two-winding transformer. */
export const Transformer: React.FC = () => (
  <svg aria-hidden="true" className="sym" height="88" viewBox="0 0 61 88" width="61">
    <circle cx="30.5" cy="29.5" r="28" />
    <circle cx="30.5" cy="58.5" r="28" />
  </svg>
)
