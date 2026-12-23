import React from 'react'

/** The wheel used everywhere: the rings of the firm's logo. */
export const Wheel: React.FC<{ className?: string; x?: number; y?: number; size?: number }> = ({ className, x, y, size = 100 }) => (
  <svg aria-hidden="true" className={className ?? 'wheel'} height={size} viewBox="0 0 100 100" width={size} x={x} y={y}>
    <circle className="wheel-face" cx="50" cy="50" r="49" />
    <circle className="wheel-tyre" cx="50" cy="50" r="46" />
    {[38, 33, 28, 23].map((r) => (
      <circle className="wheel-ring" cx="50" cy="50" key={r} r={r} />
    ))}
    <circle className="wheel-hub" cx="50" cy="50" r="11" />
  </svg>
)

/** The cab of the truck, facing right. The bottom edge is the road. */
export const Cab: React.FC = () => (
  <svg aria-hidden="true" className="cab" viewBox="0 0 260 420">
    <path className="v-ink" d="M0 338h170v26H0z" />
    <path className="v-deep" d="M24 74V26q0-10 10-9 74 6 128 57z" />
    <path className="v-mauve" d="M10 334V84q0-14 14-14h174q14 0 18 14l24 104q4 14 4 30v116z" />
    <path className="v-deep" d="M10 330h238v26q0 10-10 10H10z" />
    <path className="v-glass" d="M112 104h50q8 0 8 8v76q0 8-8 8h-50q-8 0-8-8v-76q0-8 8-8zM190 104h9q6 0 8 6l19 78q2 8-6 8h-30q-8 0-8-8v-76q0-8 8-8z" />
    <path className="v-line" d="M88 92v238M176 92v238M100 222h24M190 226h52M190 244h54M190 262h54" />
    <path className="v-light" d="M216 290h28v26h-28q-8 0-8-13t8-13z" />
    <Wheel size={104} x={92} y={316} />
  </svg>
)

/** A passenger car driving ahead of the truck. */
export const Car: React.FC = () => (
  <svg aria-hidden="true" className="car" viewBox="0 0 440 160">
    <path className="v-deep" d="M14 128q-8-46 10-58 14-8 60-12Q128 8 176 6h64q40 0 82 50 76 6 98 26 16 14 12 46z" />
    <path className="v-glass" d="M108 58q32-34 70-36h18v36zM210 22h30q26 0 54 36h-84z" />
    <path className="v-line" d="M202 22v100M218 76h24" />
    <path className="v-light" d="M400 80q20 8 24 22h-22q-10-8-2-22z" />
    <Wheel size={80} x={52} y={80} />
    <Wheel size={80} x={302} y={80} />
  </svg>
)
