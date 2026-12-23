'use client'

import React, { useState } from 'react'
import { Choice } from './Choice'

export type Colours = { thickness: string[]; colours: { ral: string; hex: string; t: number[] }[] }

const dark = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! < 0.18
}

/** RAL colours of the pre-painted sheet, by thickness. Colours without a thickness are made to order. */
export function ColourChart({ thickness, colours }: Colours) {
  const [t, setT] = useState(-1)
  const shown = t < 0 ? colours : colours.filter((c) => c.t.includes(t))
  return (
    <div className="chart">
      <Choice legend="Grosimea tablei" onChange={setT} options={[{ value: -1, label: 'Toate' }, ...thickness.map((label, value) => ({ value, label }))]} value={t} />
      <p aria-live="polite" className="finder-count">
        <strong>{shown.length} {shown.length % 100 > 19 || shown.length % 100 === 0 ? 'de ' : ''}culori</strong>
      </p>
      <ul className="swatches">
        {shown.map((c) => (
          <li key={c.ral} style={{ background: c.hex, color: dark(c.hex) ? '#fff' : '#000' }}>
            RAL {c.ral}
          </li>
        ))}
      </ul>
    </div>
  )
}
