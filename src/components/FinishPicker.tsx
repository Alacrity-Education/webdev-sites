'use client'
import React, { useState } from 'react'
import type { Finish } from '@/types'

/** The company's sample knob on the tile from its logo; the small knobs change the finish. */
export const FinishPicker: React.FC<{ finishes: Finish[] }> = ({ finishes }) => {
  const [at, setAt] = useState(0)
  const f = finishes[at]!
  return (
    <div className="picker">
      <div className="picker-tile">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={`Același buton în finisajul ${f.name}`} fetchPriority="high" height={f.height} src={f.image} width={f.width} />
      </div>
      <p className="picker-name">
        <span className="ring">{f.code}</span> {f.name}
      </p>
      <fieldset className="swatches">
        <legend className="sr">Alegeți finisajul butonului din imagine</legend>
        {finishes.map((x, i) => (
          <label key={x.code} title={x.name}>
            <input checked={i === at} name="finisaj" onChange={() => setAt(i)} type="radio" value={x.code} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={x.name} height={x.height} src={x.image} width={x.width} />
          </label>
        ))}
      </fieldset>
    </div>
  )
}
