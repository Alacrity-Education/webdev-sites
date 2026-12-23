import React from 'react'

const INK = '#17242e'
const BLUE = '#0079c1'
const DEEP = '#0b4a75'
const ORANGE = '#f08a24'
const STEEL = '#c9d1d7'
const PAPER = '#fff'

const at = (cx: number, cy: number, r: number, a: number) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`

/** Outline of a gear with straight teeth and a round hole (cut out with the even-odd rule). */
export const gear = (cx: number, cy: number, outer: number, root: number, hole: number, teeth: number) => {
  const step = (2 * Math.PI) / teeth
  const points = Array.from({ length: teeth }, (_, i) => {
    const a = i * step + Math.PI / 2 - step / 4
    return [at(cx, cy, root, a - step * 0.02), at(cx, cy, outer, a + step * 0.05), at(cx, cy, outer, a + step * 0.45), at(cx, cy, root, a + step * 0.52)].join(' ')
  })
  return `M${points.join(' ')}zM${cx - hole} ${cy}a${hole} ${hole} 0 1 0 ${2 * hole} 0a${hole} ${hole} 0 1 0 ${-2 * hole} 0z`
}

const lines = (n: number, d: (i: number) => string) => Array.from({ length: n }, (_, i) => d(i)).join('')

/** One flat drawing per product group. Every object stands on y = 200, the top of the shelf. */
const DRAWINGS = {
  piese: (
    <>
      <path d={gear(92, 114, 86, 64, 31, 9)} fill={ORANGE} fillRule="evenodd" />
      <path d={gear(111, 114, 86, 64, 31, 9)} fill={STEEL} fillRule="evenodd" />
      <circle cx="111" cy="114" fill="none" r="46" stroke={PAPER} strokeWidth="5" />
    </>
  ),
  curele: (
    <>
      <ellipse cx="88" cy="102" fill="none" rx="68" ry="89" stroke={INK} strokeWidth="18" />
      <ellipse cx="88" cy="102" fill="none" rx="60" ry="81" stroke="#5c6b76" strokeDasharray="5 6" strokeWidth="5" />
      <ellipse cx="130" cy="143" fill="none" rx="50" ry="48" stroke={DEEP} strokeWidth="17" />
      <ellipse cx="130" cy="143" fill="none" rx="50" ry="48" stroke="#d8262a" strokeDasharray="42 400" strokeDashoffset="-20" strokeWidth="17" />
    </>
  ),
  rulmenti: (
    <>
      <path d="M14 104h84v96H14z" fill={BLUE} />
      <path d="M14 104l18-20h84l-18 20z" fill="#5cb0e2" />
      <path d="M26 122h40v20H26z" fill={PAPER} />
      <circle cx="122" cy="130" fill={STEEL} r="70" />
      <circle cx="122" cy="130" fill={INK} r="55" />
      {Array.from({ length: 10 }, (_, i) => {
        const [cx, cy] = at(122, 130, 43.5, (i * Math.PI) / 5).split(' ')
        return <circle cx={cx} cy={cy} fill={PAPER} key={i} r="10" />
      })}
      <circle cx="122" cy="130" fill={STEEL} r="32" />
      <circle cx="122" cy="130" fill={INK} r="20" />
    </>
  ),
  anvelope: (
    <>
      <circle cx="100" cy="105" fill="none" r="88" stroke={INK} strokeDasharray="17 10.65" strokeWidth="14" />
      <circle cx="100" cy="105" fill={INK} r="84" />
      <circle cx="100" cy="105" fill="none" r="66" stroke="#5c6b76" strokeWidth="3" />
      <circle cx="100" cy="105" fill={ORANGE} r="48" />
      <circle cx="100" cy="105" fill={PAPER} r="19" />
      {Array.from({ length: 6 }, (_, i) => {
        const [cx, cy] = at(100, 105, 33, (i * Math.PI) / 3).split(' ')
        return <circle cx={cx} cy={cy} fill={INK} key={i} r="5" />
      })}
    </>
  ),
  filtre: (
    <>
      <path d="M20 66h92v134H20z" fill={ORANGE} />
      <path d={lines(8, (i) => `M${31 + i * 10} 66V200`)} fill="none" stroke="#b45c08" strokeWidth="4" />
      <path d="M14 54h104v18H14zM14 184h104v16H14z" fill={INK} />
      <path d="M100 32h82q8 0 8 8v152q0 8-8 8h-82q-8 0-8-8V40q0-8 8-8z" fill={PAPER} />
      <path d="M92 86h98v62H92z" fill={BLUE} />
      <path d="M104 12h74v22h-74z" fill={DEEP} />
      <path d="M106 106h48v8h-48zM106 122h32v8h-32z" fill={PAPER} />
    </>
  ),
  sfoara: (
    <>
      <path d="M44 48Q100 28 156 48Q174 122 156 196Q100 204 44 196Q26 122 44 48z" fill={BLUE} />
      <g fill="none" stroke="#8fcbee" strokeWidth="4">
        <path d={lines(6, (i) => `M${38 + (i === 0 || i === 5 ? 6 : 0)} ${62 + i * 22}Q100 ${84 + i * 22} ${160 - (i === 0 || i === 5 ? 4 : 0)} ${54 + i * 22}`)} />
      </g>
      <ellipse cx="100" cy="47" fill={DEEP} rx="56" ry="14" />
      <ellipse cx="100" cy="47" fill={INK} rx="22" ry="6" />
      <path d="M150 170Q186 160 178 182T194 192" fill="none" stroke={BLUE} strokeLinecap="round" strokeWidth="5" />
    </>
  ),
}

export type PartName = keyof typeof DRAWINGS

export const Part: React.FC<{ name: PartName }> = ({ name }) => {
  if (!DRAWINGS[name]) throw new Error(`content/pages: unknown drawing "${name}"`)
  return (
    <svg aria-hidden="true" className="part" viewBox="0 0 200 200">
      {DRAWINGS[name]}
    </svg>
  )
}
