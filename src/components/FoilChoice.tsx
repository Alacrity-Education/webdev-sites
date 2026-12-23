'use client'
import React from 'react'
import type { Foil } from '@/types'
import { foilName } from './Door'

export type Choice = { id: string; label: string; foil?: Foil; mix?: Foil[] }

/** White and the company's five standard foils. */
export const standard = (foils: Foil[]): Choice[] => [{ id: 'alb', label: 'Alb' }, ...foils.map((f) => ({ id: f.id, label: foilName(f), foil: f }))]

/** Colours as a row of radio buttons, each with a sample of the foil. */
export const FoilChoice: React.FC<{ name: string; legend: string; choices: Choice[]; value: string; onChange: (id: string) => void }> = ({ name, legend, choices, value, onChange }) => (
  <fieldset className="foils">
    <legend>{legend}</legend>
    <div>
      {choices.map((c) => (
        <label key={c.id}>
          <input checked={value === c.id} name={name} onChange={() => onChange(c.id)} type="radio" />
          <span className="foil-dot" style={c.mix ? { background: `linear-gradient(90deg, #fff 33%, ${c.mix[0]!.bg} 33% 66%, ${c.mix[1]!.bg} 66%)` } : { backgroundColor: c.foil?.bg ?? '#fff' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {c.foil?.image && <img alt="" decoding="async" height={376} src={c.foil.image.url} width={560} />}
          </span>
          {c.label}
        </label>
      ))}
    </div>
  </fieldset>
)
