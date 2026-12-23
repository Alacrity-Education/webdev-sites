import React from 'react'
import type { Locale, Sort } from '@/types'

/** 31.5 → "31,5" */
const mm = (n: number) => String(n).replace('.', ',')
export const range = (s: Sort) => `${mm(s.min)}–${mm(s.max)} mm`

/** The company's rhombus as a grain, `--mm` wide per millimetre: the outer one is the largest grain of the sort, the cut-out the smallest. */
export const Grain: React.FC<{ sort: Sort }> = ({ sort: { min, max, raw } }) => (
  <span aria-hidden="true" className={raw ? 'grain grain-raw' : 'grain'} style={{ '--max': max } as React.CSSProperties}>
    <svg viewBox="0 0 100 50">
      <path d={`M0 25 50 0 100 25 50 50Z${min ? inner((min / max) * 50) : ''}`} fillRule="evenodd" />
    </svg>
  </span>
)
const inner = (r: number) => `M${50 - r} 25 50 ${25 - r / 2} ${50 + r} 25 50 ${25 + r / 2}Z`

export const names: Record<Locale, { raw: string; sort: string; sorts: string }> = {
  ro: { raw: 'Balast natural (brut)', sort: 'Sort', sorts: 'Agregate sortate' },
  hu: { raw: 'Natúr bányakavics (nyers)', sort: 'Frakció', sorts: 'Osztályozott termékek' },
}
