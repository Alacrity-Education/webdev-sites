import React from 'react'

/** x, top of the glass, top of the liquid */
const TUBES = [
  [30, 40, 150],
  [150, 66, 196],
  [270, 92, 226],
  [390, 118, 272],
  [510, 144, 322],
] as const
const W = 84
const BOTTOM = 560

const tube = (x: number, top: number) =>
  `M${x} ${top}V${BOTTOM - W / 2}a${W / 2} ${W / 2} 0 0 0 ${W} 0V${top}z`

/** Test tubes in a rack. */
const Tubes: React.FC = () => (
  <>
    {TUBES.map(([x, top, level]) => (
      <g key={x}>
        <path d={tube(x, top)} fill="var(--glass)" />
        <path d={tube(x, level)} fill="var(--liquid)" />
        <ellipse cx={x + W / 2} cy={level} fill="var(--surface)" rx={W / 2} ry="9" />
        <path d={`M${x + 16} ${top + 28}V${BOTTOM - 50}M${x + 27} ${top + 28}V${BOTTOM - 38}`} stroke="#fff" strokeLinecap="round" strokeOpacity=".55" strokeWidth="5" />
        <rect fill="var(--brand)" height="14" rx="7" width={W + 16} x={x - 8} y={top - 7} />
      </g>
    ))}
    {/* A drop above the last tube. */}
    <path d="M552 58c12 18 17 27 17 36a17 17 0 0 1-34 0c0-9 5-18 17-36z" fill="var(--accent)" />
    <path d="M538 0h28v30l-9 18h-10l-9-18z" fill="var(--brand)" />
    <rect fill="var(--brand)" height="30" width="660" x="0" y="404" />
    <rect fill="var(--deep)" height="30" width="660" x="0" y="550" />
  </>
)

/** A microscope on a table, with a slide on its stage. */
const Microscope: React.FC = () => (
  <>
    <circle cx="330" cy="300" fill="var(--glass)" r="236" />
    <path d="M372 196c92 22 142 92 142 172 0 62-30 114-78 146h-70c60-28 98-80 98-144 0-60-38-110-100-130z" fill="var(--brand)" />
    <g transform="rotate(-24 300 200)">
      <rect fill="var(--deep)" height="40" rx="8" width="64" x="268" y="40" />
      <rect fill="var(--liquid)" height="196" rx="14" width="88" x="256" y="76" />
      <rect fill="var(--surface)" height="196" rx="10" width="20" x="272" y="76" />
      <rect fill="var(--brand)" height="26" rx="8" width="112" x="244" y="170" />
      <path d="M270 272h60l-10 46h-40z" fill="var(--deep)" />
    </g>
    <circle cx="444" cy="296" fill="var(--accent)" r="24" />
    <circle cx="444" cy="296" fill="var(--brand)" r="9" />
    <rect fill="var(--deep)" height="22" rx="6" width="250" x="206" y="392" />
    <rect fill="var(--liquid)" height="10" rx="3" width="124" x="266" y="382" />
    <ellipse cx="328" cy="381" fill="var(--accent)" rx="18" ry="6" />
    <path d="M296 414h64l-14 42h-36z" fill="var(--surface)" />
    <rect fill="var(--brand)" height="44" rx="14" width="320" x="190" y="508" />
    <rect fill="var(--deep)" height="30" width="660" x="0" y="550" />
  </>
)

/** One large drop over a dish, with two small ones. */
const Drop: React.FC = () => (
  <>
    <circle cx="330" cy="270" fill="var(--glass)" r="236" />
    <path d="M330 48c74 104 124 172 124 242a124 124 0 0 1-248 0c0-70 50-138 124-242z" fill="var(--brand)" />
    <path d="M250 290a80 80 0 0 0 62 78" fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity=".55" strokeWidth="12" />
    <path d="M508 150c24 34 38 54 38 76a38 38 0 0 1-76 0c0-22 14-42 38-76z" fill="var(--liquid)" />
    <path d="M134 238c17 24 27 38 27 54a27 27 0 0 1-54 0c0-16 10-30 27-54z" fill="var(--accent)" />
    <path d="M110 470h440c0 46-52 82-116 82H226c-64 0-116-36-116-82z" fill="var(--surface)" />
    <path d="M110 470h440c0 14-5 26-13 38H123c-8-12-13-24-13-38z" fill="var(--liquid)" />
    <rect fill="var(--deep)" height="16" rx="8" width="480" x="90" y="456" />
    <rect fill="var(--deep)" height="30" width="660" x="0" y="550" />
  </>
)

const DRAWINGS = { tubes: Tubes, microscope: Microscope, drop: Drop }

/** The drawing named in home.json, in the colours from lab.json: --brand, --deep, --liquid, --surface, --glass, --accent. */
export const Drawing: React.FC<{ name: keyof typeof DRAWINGS }> = ({ name }) => {
  const Picture = DRAWINGS[name]
  if (!Picture) throw new Error(`content/pages: unknown drawing "${name}"; there are ${Object.keys(DRAWINGS).join(', ')}`)
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 0 660 580">
      <Picture />
    </svg>
  )
}
