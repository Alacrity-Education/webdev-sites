import React from 'react'

/** A microscope on a table, with a slide on its stage, looking to the right. */
const Microscope: React.FC = () => (
  <>
    <g transform="matrix(-1 0 0 1 660 0)">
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
    </g>
    <rect fill="var(--deep)" height="30" width="6660" x="-3000" y="550" />
  </>
)

const DRAWINGS = { microscope: Microscope }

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
