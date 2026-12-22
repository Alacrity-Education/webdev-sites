import React from 'react'

/** The four signs from the school's crest, redrawn: music, letters, computing, visual arts. */
export type IconName = 'music' | 'book' | 'computer' | 'palette'

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

export const signs: Record<IconName, React.ReactNode> = {
  music: (
    <>
      <path d="M4 15h40M4 22h40M4 29h40M4 36h40" {...line} strokeWidth={1} opacity={0.55} />
      <path d="M13 32V11q1 6 6 8M27 37V15l14-5v21" {...line} strokeWidth={2.4} />
      <path d="M27 15l14-5v5l-14 5z" fill="currentColor" />
      <ellipse cx="9.8" cy="32.4" rx="4.2" ry="3.2" transform="rotate(-18 9.8 32.4)" fill="currentColor" />
      <ellipse cx="23.8" cy="37.4" rx="4.2" ry="3.2" transform="rotate(-18 23.8 37.4)" fill="currentColor" />
      <ellipse cx="37.8" cy="31.4" rx="4.2" ry="3.2" transform="rotate(-18 37.8 31.4)" fill="currentColor" />
    </>
  ),
  book: (
    <>
      <path d="M24 15C19 10 12 10 8 13L3 33c6-3 15-3 21 2 6-5 15-5 21-2l-5-20c-4-3-11-3-16 2z" {...line} strokeWidth={2.4} />
      <path d="M24 15v20M2 38h18q4 3 8 0h18" {...line} strokeWidth={2.4} />
    </>
  ),
  computer: (
    <>
      <rect x="6" y="7" width="36" height="27" rx="2" {...line} strokeWidth={2.4} />
      <path d="M6 30h36v4H6zM21 35h6l1 5h-8zM15 40h18v2H15z" fill="currentColor" />
      <path d="M13 18h22M13 18v-5h9M13 18v6h12" {...line} />
      <circle cx="13" cy="18" r="2.6" fill="currentColor" />
      <circle cx="35" cy="18" r="2.6" fill="currentColor" />
      <circle cx="23" cy="13" r="2.6" fill="currentColor" />
      <circle cx="26" cy="24" r="2.6" fill="currentColor" />
    </>
  ),
  palette: (
    <>
      <path
        d="M33 14C28 8 17 8 10 15S2 33 9 39c5 4 10 1 10-4s4-7 8-5c5 2 9-1 10-6"
        {...line}
        strokeWidth={2.4}
      />
      <circle cx="10" cy="24" r="2.6" fill="currentColor" />
      <circle cx="16" cy="17" r="2.6" fill="currentColor" />
      <circle cx="25" cy="15" r="2.6" fill="currentColor" />
      <path d="M43 5L33 29" {...line} strokeWidth={3.2} />
      <path d="M31 29l5 2c0 6-3 9-8 11 2-5 1-8 3-13z" fill="currentColor" />
    </>
  ),
}

export const Sign: React.FC<{ name: IconName; className?: string }> = ({ name, className }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    {signs[name]}
  </svg>
)
