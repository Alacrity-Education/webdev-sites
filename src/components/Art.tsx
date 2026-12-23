import React from 'react'

const C = '#058eac'
const D = '#07647a'
const G = '#505050'
const L = '#b9cdd3'
const O = '#fb9a33'
const W = '#fff'

/** One drawing for each catalogue category that lists products, in the same shapes and colours as the first screen. */
const ART: Record<string, React.ReactNode> = {
  porti: (
    <>
      <path d="M22 40h20v90H22zM198 40h20v90h-20z" fill={W} />
      <path d="M18 34h28v7H18zM194 34h28v7h-28z" fill={L} />
      <path d="M200 24a8 8 0 0 1 16 0v10h-16z" fill={O} />
      <path d="M46 54h70v6H46zM46 112h70v8H46zM46 54h6v66h-6zM110 54h6v66h-6zM60 60h4v52h-4zM72 60h4v52h-4zM84 60h4v52h-4zM96 60h4v52h-4zM124 54h70v6h-70zM124 112h70v8h-70zM124 54h6v66h-6zM188 54h6v66h-6zM140 60h4v52h-4zM152 60h4v52h-4zM164 60h4v52h-4zM176 60h4v52h-4z" fill={C} />
      <path d="M40 84h50v9H40zM150 84h50v9h-50z" fill={G} />
    </>
  ),
  efractie: (
    <>
      <path d="M120 52 34 130h172z" fill={C} opacity=".22" />
      <path d="M120 52 84 130h72z" fill={C} opacity=".3" />
      <path d="M97 14h46a6 6 0 0 1 6 6v28c0 14-10 24-29 24S91 62 91 48V20a6 6 0 0 1 6-6z" fill={W} />
      <path d="M99 40h42v8c0 9-7 16-21 16s-21-7-21-16z" fill={D} />
      <circle cx="120" cy="27" fill={O} r="4" />
    </>
  ),
  incendiu: (
    <>
      <rect fill={W} height="92" rx="10" width="92" x="74" y="24" />
      <path d="M94 24h52v14a26 26 0 0 1-52 0z" fill={O} />
      <path d="M94 80h52v5H94zM94 91h52v5H94zM94 102h52v5H94z" fill={D} />
      <path d="M58 48a32 32 0 0 0 0 44M44 38a48 48 0 0 0 0 64M182 48a32 32 0 0 1 0 44M196 38a48 48 0 0 1 0 64" fill="none" stroke={C} strokeWidth="6" />
    </>
  ),
  video: (
    <>
      <path d="M24 30h12v56H24z" fill={L} />
      <path d="M36 52h22v9H36z" fill={G} />
      <g transform="rotate(10 90 56)">
        <path d="M52 40h70v32H60a8 8 0 0 1-8-8z" fill={W} />
        <path d="M58 34h76v7H58z" fill={L} />
        <path d="M122 41h14v30h-14z" fill={D} />
        <path d="M136 47h5v18h-5z" fill={O} />
      </g>
      <rect fill={G} height="52" rx="4" width="74" x="146" y="70" />
      <path d="M151 75h30v19h-30zM185 75h30v19h-30zM151 98h30v19h-30zM185 98h30v19h-30z" fill={C} />
      <path d="M170 122h26v8h-26z" fill={G} />
    </>
  ),
  acces: (
    <>
      <path d="M64 14h84v116H64z" fill={L} />
      <path d="M72 22h68v108H72z" fill={C} />
      <path d="M72 22h34v108H72z" fill={D} opacity=".35" />
      <path d="M88 22h52v11H88z" fill={G} />
      <circle cx="131" cy="82" fill={W} r="4" />
      <rect fill={W} height="40" rx="5" width="30" x="168" y="58" />
      <circle cx="183" cy="78" fill={O} r="9" />
    </>
  ),
  bariere: (
    <>
      <path d="M34 62h30v68H34z" fill={C} />
      <path d="M30 56h38v8H30z" fill={D} />
      <g transform="rotate(-12 49 74)">
        <path d="M40 68h182v11H40z" fill={W} />
        <path d="M78 68h22v11H78zM122 68h22v11h-22zM166 68h22v11h-22z" fill={O} />
      </g>
      <circle cx="49" cy="74" fill={G} r="8" />
    </>
  ),
}

export const Art: React.FC<{ name: string }> = ({ name }) => (
  <svg aria-hidden="true" className="art" viewBox="0 0 240 144">
    <path d="M0 130h240v14H0z" fill={L} opacity=".55" />
    {ART[name]}
  </svg>
)
