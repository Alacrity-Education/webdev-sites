import React from 'react'

const ALT = { curte: 'Desen: mătură de curte din paie', coada: 'Desen: mătură cu coadă' }

/** Straw as lines that open from the binding (x1 to x2 at y) to the lower edge. */
const straws = (n: number, [x1, x2, y]: number[], [a, b, end]: number[]) =>
  Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n
    return `M${(x1! + (x2! - x1!) * t).toFixed(1)} ${y}L${(a! + (b! - a!) * t).toFixed(1)} ${end! - (i % 3) * 4}`
  }).join('')

/** Simple drawings of our own, in the colours of the logo. They show the kind of broom, not a model. */
export const BroomDrawing: React.FC<{ name: 'curte' | 'coada' }> = ({ name }) => (
  <svg aria-label={ALT[name]} role="img" viewBox="0 0 200 260">
    {name === 'curte' ? (
      <>
        <path className="broom-straw" d="M88 14Q100 8 112 14L118 96Q160 160 172 246Q100 256 28 246Q40 160 82 96Z" />
        <path className="broom-line" d={straws(13, [85, 115, 100], [34, 166, 244])} />
        <path className="broom-line" d="M94 16L92 92M100 14V92M106 16L108 92" />
        <path className="broom-dark" d="M86 40H114M85 58H115" />
        <path className="broom-red" d="M82 94H118" />
      </>
    ) : (
      <>
        <path className="broom-stick" d="M100 6V150" />
        <path className="broom-straw" d="M84 132Q100 124 116 132L124 156Q150 170 154 250H46Q50 170 76 156Z" />
        <path className="broom-line" d={straws(11, [78, 122, 178], [51, 149, 248])} />
        <path className="broom-dark" d="M82 138H118" />
        <path className="broom-red" d="M64 172H136" />
        <path className="broom-blue" d="M58 188H142" />
      </>
    )}
  </svg>
)
