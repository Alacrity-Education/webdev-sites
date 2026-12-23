'use client'
import React, { useState } from 'react'
import type { Foil } from '@/types'
import { Door } from './Door'

const GROUPS: [title: string, test: (f: Foil) => boolean][] = [
  ['Folii standard la Streamline SL76', (f) => !!f.ro],
  ['Alte imitații de lemn', (f) => !f.ro && f.wood],
  ['Nuanțe unicolore', (f) => !f.wood],
]

/** The whole palette beside a door that takes the chosen foil. */
export function PaletteView({ foils, model }: { foils: Foil[]; model: string }) {
  const [id, setId] = useState('1')
  const foil = foils.find((f) => f.id === id)!
  return (
    <div className="palette">
      <div className="palette-door">
        <Door foil={foil} model={model} priority />
        <p aria-live="polite">
          <strong>{foil.name}</strong>
          {foil.ro && <span>{foil.ro}</span>}
        </p>
      </div>
      <div className="palette-list">
        {GROUPS.map(([title, test]) => (
          <fieldset key={title}>
            <legend>{title}</legend>
            <div>
              {foils.filter(test).map((f) => (
                <label key={f.id}>
                  <input checked={id === f.id} name="folie" onChange={() => setId(f.id)} type="radio" />
                  <span className="swatch" style={{ backgroundColor: f.bg }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img alt="" decoding="async" height={376} loading="lazy" src={f.image!.url} width={560} />
                  </span>
                  <span>
                    {f.name}
                    {f.ro && <span className="muted"> {f.ro}</span>}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  )
}
