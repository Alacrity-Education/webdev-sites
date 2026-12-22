import React from 'react'

/** The four page edges of the library's logo, bottom to top. Coordinates are
 *  those of the 512 px icon on the official site. */
export const STROKES = [
  { d: 'M152 416C236 416 262 252 262 44', width: 17, color: '#0097e6' },
  { d: 'M196 416C262 400 284 262 284 88', width: 15, color: '#00a8ff' },
  { d: 'M240 416C290 384 306 262 306 132', width: 13, color: '#718093' },
  { d: 'M284 416C318 366 328 268 328 176', width: 11, color: '#b2bec3' },
]

const Strokes = () => (
  <>
    {STROKES.map((s) => (
      <path
        d={s.d}
        fill="none"
        key={s.d}
        pathLength={1}
        stroke={s.color}
        strokeLinecap="round"
        strokeWidth={s.width}
      />
    ))}
  </>
)

/** The logo without its lettering; the name stands next to it as text. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="40 28 443 440">
    <Strokes />
    <path d="M43 459h437" stroke="#2f3640" strokeWidth="7" />
  </svg>
)

/** The same strokes at the left edge of a photo. The white shape hides the photo
 *  up to the last stroke, so the picture reads as the next page. */
export const PageEdge: React.FC = () => (
  <svg aria-hidden="true" className="page-edge" viewBox="140 24 194 402">
    <path d="M139 23H328V176C328 268 318 366 284 416V427H139Z" fill="#fff" />
    <Strokes />
  </svg>
)
