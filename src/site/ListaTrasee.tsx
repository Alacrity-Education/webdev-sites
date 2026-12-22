'use client'
import { useState } from 'react'

import type { Traseu } from './trasee'
import { Marcaj } from './ui'

const FILTRE: [string, (t: Traseu) => boolean][] = [
  ['Toate', () => true],
  ['Până la 3 ore', (t) => !t.bicicleta && t.ore <= 3],
  ['4–6 ore', (t) => !t.bicicleta && t.ore > 3],
  ['Cu bicicleta', (t) => t.bicicleta],
]

export function ListaTrasee({ trasee }: { trasee: Traseu[] }) {
  const [f, setF] = useState(0)
  const lista = trasee.filter(FILTRE[f]![1])
  return (
    <div className="trasee">
      <div className="filtre" role="group" aria-label="Alegeți traseele după durată">
        {FILTRE.map(([n], i) => (
          <button key={n} type="button" aria-pressed={i === f} onClick={() => setF(i)}>{n}</button>
        ))}
      </div>
      <p className="mic" role="status" style={{ marginTop: '0.8rem' }}>
        {lista.length === trasee.length ? `${lista.length} trasee` : `${lista.length} din ${trasee.length} trasee`}
      </p>
      <ul className="lista-trasee">
        {lista.map((t) => <Rand key={t.slug} t={t} />)}
      </ul>
    </div>
  )
}

export function Rand({ t }: { t: Traseu }) {
  return (
    <li>
      <Marcaj forma={t.forma} culoare={t.culoare} marcaj={t.marcaj} />
      <div>
        <h3><a href={`/trasee/${t.slug}`}>{t.nume}</a></h3>
        <p>{t.intro}</p>
        <p className="mic">{t.zona}</p>
      </div>
      <p className="masuri">{t.lungime}<br />{t.durata}</p>
    </li>
  )
}
