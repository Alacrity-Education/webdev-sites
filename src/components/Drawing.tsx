import React from 'react'

/**
 * One drawing per kind of material, all standing on the same line. The line comes from the logo:
 * it runs low, climbs once at a slant and goes on higher. 0,0 is the middle of the object, on the line.
 */
const OBJECTS = {
  constructii: (
    <>
      <path className="solid" d="M-33-52H33V-26H-33z" />
      <path d="M-66-26H0V0H-66zM0-26H66V0H0zM-66-52H-33V-26H-66zM33-52H66V-26H33zM-66-78H0V-52H-66zM-66-104H-33V-78H-66z" />
    </>
  ),
  logistica: (
    <>
      <path d="M-66-22H66V-13H-66zM-60-13V0M-46-13V0M-7-13V0M7-13V0M46-13V0M60-13V0" />
      <path className="solid" d="M0-64H58V-22H0z" />
      <path d="M-58-64H0V-22H-58zM-31-104H29V-64H-31zM-29-64V-52M-1-104V-92" />
    </>
  ),
  sanitare: (
    <>
      <path d="M-57 0V-58Q-57-76-39-76H18Q56-76 56-42H34Q34-54 20-54H-29Q-35-54-35-48V0" />
      <path d="M-14-76V-92H-2V-76" />
      <path className="solid" d="M-36-106H20V-92H-36zM-64-24H-28V-12H-64z" />
      <path d="M45-30Q54-17 45-13Q36-17 45-30z" />
    </>
  ),
  electrice: (
    <>
      <path d="M-18-84V-108M18-84V-108" strokeWidth="9" />
      <path className="solid" d="M-38-84H38V-64Q38-40 14-40H-14Q-38-40-38-64z" />
      <path d="M-8-40V-26H8V-40M0-26V-20Q0 0 20 0" />
    </>
  ),
  metalurgice: (
    <>
      <path d="M-30-58L36-88V-42L-30-12zM-30-12L36-42H60L-6-12z" />
      <path d="M-66-72L0-102H60L-6-72zM-6-72L60-102V-90L-6-60zM-6-12L60-42V-30L-6 0z" />
      <path className="solid" d="M-66-72H-6V-60H-30V-12H-6V0H-66V-12H-42V-60H-66z" />
    </>
  ),
  protectie: (
    <>
      <path d="M-58-15C-58-62-38-86-4-86C30-86 50-62 50-15zM-20-84Q-10-64-10-42M10-85Q22-64 22-42" />
      <path className="solid" d="M-62-15H50Q66-15 74-3H-62z" />
    </>
  ),
  igienizare: (
    <>
      <path d="M-62-58H12L4 0H-54zM-58-68Q-50-106-25-106Q0-106 8-68" />
      <path className="solid" d="M-66-68H16V-56H-66z" />
      <path d="M66-108L50-38" />
      <path className="solid" d="M36-38H62L70 0H26z" />
    </>
  ),
} as const

export type DrawingId = keyof typeof OBJECTS

const LOW = 150
const STEP = 28
/** Far enough to leave any screen; the band cuts it. */
const FAR = 3000

/**
 * In the row on the home page: where the line continues past the cell. The row has seven cells,
 * four on a tablet, two on a phone, so some ends are drawn only there (see .only-2 and .only-24).
 */
const ROW: { d: string; more?: string; only?: string }[] = [
  { d: `M${-FAR} ${LOW}H200` },
  { d: `M0 ${LOW}H200`, more: `M200 ${LOW}H${FAR}`, only: 'only-2' },
  { d: `M0 ${LOW}H200`, more: `M0 ${LOW}H${-FAR}`, only: 'only-2' },
  {
    d: `M0 ${LOW}H8Q14 ${LOW} 17 ${LOW - 6}L25 ${LOW - STEP + 6}Q28 ${LOW - STEP} 34 ${LOW - STEP}H200`,
    more: `M200 ${LOW - STEP}H${FAR}`,
    only: 'only-24',
  },
  { d: `M0 ${LOW - STEP}H200`, more: `M0 ${LOW - STEP}H${-FAR}`, only: 'only-24' },
  { d: `M0 ${LOW - STEP}H200`, more: `M200 ${LOW - STEP}H${FAR}`, only: 'only-2' },
  { d: `M0 ${LOW - STEP}H${FAR}`, more: `M0 ${LOW - STEP}H${-FAR}`, only: 'only-2' },
]

export const Drawing: React.FC<{ id: DrawingId; row?: number }> = ({ id, row }) => {
  const line = row === undefined ? { d: `M20 ${LOW}H180` } : ROW[row]!
  const y = row !== undefined && row > 2 ? LOW - STEP : LOW
  return (
    <svg aria-hidden="true" className="drawing" viewBox="0 -12 200 168">
      <g transform={`translate(${row === 3 ? 114 : 100} ${y}) scale(1.18)`}>{OBJECTS[id]}</g>
      <path className="line" d={line.d} />
      {'more' in line && line.more && <path className={`line ${line.only}`} d={line.more} />}
    </svg>
  )
}
