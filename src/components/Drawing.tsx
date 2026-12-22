import React from 'react'

/** A microscope with a slide on its stage. The table runs to both edges of the screen; .hero cuts it. */
export const Drawing: React.FC = () => (
  <svg aria-hidden="true" className="drawing" viewBox="0 0 660 580">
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
    <rect fill="var(--deep)" height="30" width="8000" x="-4000" y="550" />
  </svg>
)
