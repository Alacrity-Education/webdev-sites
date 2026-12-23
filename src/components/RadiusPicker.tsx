'use client'
import React, { useId, useState } from 'react'
import { LEVELS, MODELS } from '@/data/prevectron'

const MAX = 120 // the largest radius in the tables, so every choice is drawn to the same scale

/** Level, model and height in, protection radius out. Only figures from the published tables. */
export const RadiusPicker: React.FC = () => {
  const id = useId()
  const [levelName, setLevel] = useState('III')
  const [model, setModel] = useState('3S 40')
  const [height, setHeight] = useState(5)

  const level = LEVELS.find((l) => l.name === levelName)!
  // The tables do not share all heights: keep the nearest one when the level changes.
  const h = level.heights.reduce((a, b) => (Math.abs(b - height) < Math.abs(a - height) ? b : a))
  const at = level.heights.indexOf(h)
  const radius = level.radii[model]![at]!

  return (
    <div className="picker">
      <form className="picker-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Nivel de protecție</legend>
          <div className="choices">
            {LEVELS.map((l) => (
              <label key={l.name}>
                <input checked={l.name === levelName} name={`${id}-n`} onChange={() => setLevel(l.name)} type="radio" />
                <span>{l.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Model Prevectron 3</legend>
          <div className="choices">
            {MODELS.map((m) => (
              <label key={m.name}>
                <input checked={m.name === model} name={`${id}-m`} onChange={() => setModel(m.name)} type="radio" />
                <span>{m.name.replace(' ', '\u00a0')}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Înălțimea vârfului peste suprafața protejată</legend>
          <div className="choices">
            {level.heights.map((v) => (
              <label key={v}>
                <input checked={v === h} name={`${id}-h`} onChange={() => setHeight(v)} type="radio" />
                <span>{v}&nbsp;m</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p aria-live="polite" className="picker-result">
          <span>Raza de protecție</span>
          <strong>
            {radius}
            {'\u00a0'}m
          </strong>
        </p>
      </form>
      <svg aria-label={`Vedere de sus: cerc de protecție cu raza de ${radius} m, lângă cele ale celorlalte modele`} className="picker-plan" role="img" viewBox="-124 -124 248 262">
        {MODELS.map((m) => (
          <circle className="plan-ring" key={m.name} r={(level.radii[m.name]![at]! / MAX) * 120} />
        ))}
        <circle className="plan-zone" style={{ r: `${(radius / MAX) * 120}px` } as React.CSSProperties} r={(radius / MAX) * 120} />
        <line className="plan-radius" x2={(radius / MAX) * 120} y2="0" />
        <circle className="plan-tip" r="2.5" />
        <text textAnchor="middle" x={(radius / MAX) * 60} y="-4">
          {radius} m
        </text>
        <g className="plan-scale">
          <path d="M-20 128v4h40v-4" />
          <text x="25" y="134">
            40 m
          </text>
        </g>
      </svg>
    </div>
  )
}
