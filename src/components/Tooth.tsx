import React from 'react'

/**
 * One tooth in its gum for each service. The gum meets both sides of the picture at the same height,
 * so pictures set side by side make one row. Colours: --crown, --root, --gum, --line-ink, --accent.
 */
export type ToothKind = 'aparat' | 'implant' | 'copii' | 'gingie' | 'punte' | 'estetica'

const GUM = 'M0 104C22 104 30 124 100 124S178 104 200 104V260H0Z'
const CROWN = 'M46 62C42 36 60 25 79 31C89 34 94 39 100 39C106 39 111 34 121 31C140 25 158 36 154 62C152 84 146 98 141 118C122 131 78 131 59 118C54 98 48 84 46 62Z'
const ROOTS = 'M59 112C61 150 64 192 76 226C80 237 90 235 92 222C94 200 94 178 100 168C106 178 106 200 108 222C110 235 120 237 124 226C136 192 139 150 141 112Z'

const Narrow: React.FC<{ x: number; root?: boolean; className?: string }> = ({ x, root = true, className = 't-crown' }) => (
  <g transform={`translate(${x} 0)`}>
    {root && <path className="t-root" d="M10 110C12 150 17 190 26 216C35 190 40 150 42 110Z" />}
    <path className={className} d="M2 46C2 36 12 33 26 33S50 36 50 46C52 72 45 96 42 116C34 125 18 125 10 116C7 96 0 72 2 46Z" />
  </g>
)

const Star: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path className="t-accent" d={`M${x} ${y - r}Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y}Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r}Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y}Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`} />
)

const DRAWINGS: Record<ToothKind, React.ReactNode> = {
  aparat: (
    <>
      {[16, 74, 132].map((x) => (
        <Narrow key={x} x={x} />
      ))}
      <path className="t-wire" d="M10 75Q100 83 190 75" />
      {[42, 100, 158].map((x) => (
        <rect className="t-accent" height="24" key={x} rx="4" width="24" x={x - 12} y="66" />
      ))}
    </>
  ),
  implant: (
    <>
      <path className="t-accent" d="M84 112H116L111 144H89Z" />
      <path className="t-accent" d="M78 146H122L113 218Q100 234 87 218Z" />
      <path className="t-thread" d="M74 160L126 168M76 178L124 186M79 196L121 204" />
      <path className="t-crown" d={CROWN} />
    </>
  ),
  copii: (
    <>
      <path className="t-bud" d={CROWN} transform="translate(38 142) scale(.62)" />
      <path className="t-root" d="M70 112C70 128 70 142 76 150C84 152 90 140 100 140S116 152 124 150C130 142 130 128 130 112Z" />
      <path className="t-crown" d="M62 78C60 60 72 53 84 57C92 60 95 62 100 62S108 60 116 57C128 53 140 60 138 78C137 94 133 106 130 118C118 126 82 126 70 118C67 106 63 94 62 78Z" />
      <path className="t-line" d="M80 71Q90 80 100 73Q110 80 120 71" />
    </>
  ),
  gingie: (
    <>
      <path className="t-root" d={ROOTS} />
      <path className="t-crown" d={CROWN} />
      <path className="t-line" d="M0 106C22 106 30 126 100 126S178 106 200 106" />
    </>
  ),
  punte: (
    <>
      <Narrow x={16} />
      <Narrow className="t-accent" root={false} x={74} />
      <Narrow x={132} />
      <path className="t-wire" d="M58 78H84M116 78H142" />
    </>
  ),
  estetica: (
    <>
      <path className="t-root" d={ROOTS} />
      <path className="t-crown" d={CROWN} />
      <Star r={24} x={128} y={62} />
      <Star r={13} x={166} y={28} />
    </>
  ),
}

export const Tooth: React.FC<{ kind: ToothKind }> = ({ kind }) => (
  <svg aria-hidden="true" className="tooth" focusable="false" viewBox="0 0 200 260">
    <path className="t-gum" d={GUM} />
    {DRAWINGS[kind]}
  </svg>
)
