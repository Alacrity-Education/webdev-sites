'use client'
import React, { useState } from 'react'
import type { Foil } from '@/types'
import { Door, foilName } from './Door'
import { FoilChoice, standard } from './FoilChoice'

/** First screen: seven of the company's door models side by side, in its standard foils or all in one. */
const STREET: [model: string, foil: string | null][] = [
  ['18', '1'],
  ['31', null],
  ['26', '2'],
  ['33', '3'],
  ['05', null],
  ['20', '1'],
  ['22', '4'],
]

export function DoorStreet({ foils }: { foils: Foil[] }) {
  const [value, setValue] = useState('mix')
  const byId = (id: string | null) => foils.find((f) => f.id === id)
  const choices = [{ id: 'mix', label: 'Amestecate', mix: [foils[0]!, foils[1]!] }, ...standard(foils)]
  return (
    <div className="street">
      <ul className="street-doors wrap">
        {STREET.map(([model, own]) => {
          const foil = value === 'mix' ? byId(own) : byId(value)
          return (
            <li key={model}>
              <a href={`/modele-usi-construite#model-${model}`}>
                <Door foil={foil} model={model} priority />
                <span className="street-name">
                  <span className="sr">Ușă, </span>Model {model}
                  <span className="sr">, {foilName(foil)}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
      <div className="street-floor">
        <div className="wrap">
          <FoilChoice choices={choices} legend="Schimbați culoarea (orientativă)" name="strada" onChange={setValue} value={value} />
        </div>
      </div>
    </div>
  )
}
