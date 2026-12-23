import React from 'react'

/** One drawing for each stage between the panels and the grid. */
const DRAWINGS: Record<string, React.ReactNode> = {
  panel: (
    <>
      <path className="fill" d="M16 14h40l-8 30H8z" />
      <path d="M16 14h40l-8 30H8zM29.300 14l-8 30M42.700 14l-8 30M13.300 24h40M10.700 34h40M36 44v14M26 58h20" />
    </>
  ),
  box: (
    <>
      <path className="fill" d="M12 12h40v26H12z" />
      <path d="M12 12h40v26H12zM20 38v20M28 38v20M36 38v20M44 38v20M34 17l-6 9h7l-5 8" />
    </>
  ),
  inverter: (
    <>
      <path className="fill" d="M14 8h36v50H14z" />
      <path d="M14 8h36v50H14zM21 16h22M21 22h22M21 48c4-12 7-12 11 0s7 12 11 0" transform="translate(0 -2)" />
    </>
  ),
  station: (
    <>
      <path className="fill" d="M8 20h48v36H8z" />
      <path d="M8 20h48v36H8zM4 20l4-8h48l4 8zM40 56V32h10v24" />
      <circle cx="19" cy="38" r="7" />
      <circle cx="28" cy="38" r="7" />
    </>
  ),
  pole: (
    <>
      <path d="M32 10v48M24 58h16M14 18h36M20 28h24M4 22c4 0 8-1 10-4M60 22c-4 0-8-1-10-4" />
      <path className="fill" d="M12 11h4v7h-4zM48 11h4v7h-4z" />
      <path d="M12 11h4v7h-4zM48 11h4v7h-4z" />
    </>
  ),
}

export const Icon: React.FC<{ name: string }> = ({ name }) => (
  <svg aria-hidden="true" className="icon" viewBox="0 0 64 64">
    {DRAWINGS[name]}
  </svg>
)
