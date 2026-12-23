import React from 'react'

const HOLES = [0, 60, 120, 180, 240, 300].map((a) => {
  const t = (a * Math.PI) / 180
  return { x: +(54 * Math.sin(t)).toFixed(2), y: +(-54 * Math.cos(t)).toFixed(2) }
})

/** The flange of the company's logo. Without `bore`, the centre stays open for a photo. */
export const Flange: React.FC<{ className?: string; bore?: boolean }> = ({ className, bore }) => (
  <svg aria-hidden="true" className={className} viewBox="-69 -69 138 138">
    <circle fill="#472f79" r="67" stroke="#000" strokeWidth={bore ? 2 : 0.6} />
    {HOLES.map((h) => (
      <circle cx={h.x} cy={h.y} fill="#fff" key={`${h.x} ${h.y}`} r="5.4" />
    ))}
    <circle fill="#c6c6c6" r="42" stroke="#000" strokeWidth={bore ? 1 : 0.3} />
    {bore && (
      <>
        <circle fill="#fff" r="26" stroke="#000" />
        <rect fill="#b3b2b2" height="36" stroke="#000" strokeWidth=".8" width="36" x="-18" y="-18" />
      </>
    )}
  </svg>
)

/** The letters of the logo, redrawn from the published picture. */
const Letters = () => (
  <svg aria-hidden="true" className="logo-letters" viewBox="28 28 1292 480">
    <path
      d="M391 75 358 140Q315 103 258 103C170 103 115 172 115 268C115 372 172 434 258 434Q300 434 331 410V320H269V250H412V457Q345 505 246 505C115 505 30 410 30 268C30 125 125 30 265 30C318 30 360 46 391 75ZM446 498 537 39H581L680 342 779 39H821L912 498H833L786 260 697 504H665L573 260 526 498ZM966 39Q1020 34 1090 34C1205 34 1269 82 1269 165C1269 228 1236 275 1186 294L1318 498H1225L1103 310Q1080 307 1052 307V498H966ZM1052 111V239Q1070 240 1098 240C1155 240 1183 218 1183 172C1183 128 1152 109 1090 109Q1068 109 1052 111Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
)

export const Logo: React.FC<{ tagline: string }> = ({ tagline }) => (
  <span className="logo">
    <Flange bore className="logo-mark" />
    <span className="logo-text">
      <Letters />
      <span className="logo-tag">{tagline}</span>
    </span>
  </span>
)
