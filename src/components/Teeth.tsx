import React from 'react'
import type { Scene } from '@/types'

/**
 * The one drawing of this site: a row of teeth standing in the bone, seen from the side.
 * The gum line is y = 0, crowns go up and roots go down. Whatever a scene is about is green.
 */
type Kind = 'molar' | 'premolar' | 'canine' | 'incisor'

const SHAPES: Record<Kind, { w: number; crown: string; root: string }> = {
  molar: {
    w: 124,
    crown: 'M-46 10C-60 -30 -64 -88 -46 -102C-32 -112 -17 -98 0 -98C17 -98 32 -112 46 -102C64 -88 60 -30 46 10Z',
    root: 'M-46 0C-52 46 -46 104 -36 128C-30 140 -22 132 -19 112C-15 84 -10 58 0 58C10 58 15 84 19 112C22 132 30 140 36 128C46 104 52 46 46 0Z',
  },
  premolar: {
    w: 90,
    crown: 'M-31 10C-44 -30 -47 -82 -27 -101C-13 -114 13 -114 27 -101C47 -82 44 -30 31 10Z',
    root: 'M-31 0C-32 52 -20 124 -7 142C-3 148 3 148 7 142C20 124 32 52 31 0Z',
  },
  canine: {
    w: 78,
    crown: 'M-25 10C-39 -32 -41 -74 -25 -96C-14 -112 -5 -124 0 -124C5 -124 14 -112 25 -96C41 -74 39 -32 25 10Z',
    root: 'M-25 0C-27 64 -17 142 -6 162C-3 168 3 168 6 162C17 142 27 64 25 0Z',
  },
  incisor: {
    w: 74,
    crown: 'M-22 10C-32 -30 -37 -72 -36 -98C-35 -112 -28 -115 0 -115C28 -115 35 -112 36 -98C37 -72 32 -30 22 10Z',
    root: 'M-22 0C-24 54 -15 118 -6 136C-3 142 3 142 6 136C15 118 24 54 22 0Z',
  },
}

/** An implant instead of a root. */
const Screw: React.FC = () => (
  <g>
    <path d="M-15 -4H15L19 26H-19Z" />
    <path d="M-19 32H19L11 134C9 144 -9 144 -11 134Z" />
    {[46, 62, 78, 94, 110, 126].map((y, i) => (
      <path d={`M${-26 + i * 1.6} ${y - 4}L${26 - i * 1.6} ${y + 2}`} fill="none" key={y} stroke="currentColor" strokeLinecap="round" strokeWidth="7" />
    ))}
  </g>
)

type Tooth = Kind | 'implant'

/** `at`: which tooth stands at x = `x`. */
const SCENES: Record<Scene, { teeth: Tooth[]; at: number; x: number; box: string; deep?: boolean; front?: boolean }> = {
  home: {
    teeth: [
      ...(['molar', 'molar', 'premolar', 'premolar', 'canine', 'incisor', 'incisor'] as const),
      ...(['incisor', 'incisor', 'canine', 'implant', 'premolar', 'molar', 'molar', 'molar'] as const),
      ...(['molar', 'molar', 'premolar', 'premolar', 'canine', 'incisor', 'incisor', 'incisor', 'incisor', 'canine', 'premolar', 'premolar', 'molar'] as const),
    ],
    at: 10,
    x: 40,
    box: '-900 -150 1800 345',
  },
  rehabilitation: { teeth: ['molar', 'molar', 'implant', 'canine', 'incisor', 'incisor'], at: 2, x: 0, box: '-250 -150 500 345' },
  surgery: { teeth: ['premolar', 'molar', 'molar'], at: 2, x: -20, box: '-250 -150 500 345', deep: true },
  aesthetics: { teeth: ['premolar', 'canine', 'incisor', 'incisor', 'incisor', 'incisor', 'canine', 'premolar'], at: 3, x: -37, box: '-250 -150 500 345', front: true },
}

const width = (t: Tooth) => SHAPES[t === 'implant' ? 'premolar' : t].w

export const Teeth: React.FC<{ scene: Scene }> = ({ scene }) => {
  const { teeth, at, x, box, deep, front } = SCENES[scene]
  const places: { t: Tooth; x: number }[] = []
  let left = x - width(teeth[at]!) / 2 - teeth.slice(0, at).reduce((s, t) => s + width(t), 0)
  for (const t of teeth) {
    places.push({ t, x: left + width(t) / 2 })
    left += width(t)
  }
  const first = places[0]!.x - width(teeth[0]!) / 2
  // The gum rises to a point between two teeth and dips around each neck.
  const gum = places.map((p) => `Q${p.x} 34 ${p.x + width(p.t) / 2} -16`).join('')
  return (
    <svg aria-hidden="true" className={`teeth teeth-${scene}`} preserveAspectRatio="xMidYMid slice" viewBox={box}>
      <g className="teeth-crowns">
        {places.map((p, i) => (
          <path
            className={front && p.t === 'incisor' ? 'teeth-line' : undefined}
            d={SHAPES[p.t === 'implant' ? 'premolar' : p.t].crown}
            key={i}
            transform={`translate(${p.x} 0)`}
          />
        ))}
      </g>
      <path className="teeth-bone" d={`M-2000 -16H${first}${gum}H3000V900H-2000Z`} />
      <g className="teeth-roots">
        {places.map((p, i) => p.t !== 'implant' && <path d={SHAPES[p.t].root} key={i} transform={`translate(${p.x} 16)`} />)}
      </g>
      <g className="teeth-accent">
        {places.map((p, i) => p.t === 'implant' && <g key={i} transform={`translate(${p.x} 22)`}><Screw /></g>)}
        {deep && (
          <g transform="translate(150 90) rotate(-62) scale(.74)">
            <path d={SHAPES.molar.crown} />
            <path d={SHAPES.molar.root} />
          </g>
        )}
      </g>
    </svg>
  )
}
