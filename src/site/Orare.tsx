import React from 'react'

import { NIVEL, ZILE, ZILE_SCURT, minute, profesor, type Orar } from './date'
import { Lipsa, tipo } from './Text'

/** The days on which a circle meets, as six small letters. */
export const Zile = ({ orare }: { orare: Orar[] }) => {
  const zile = new Set(orare.flatMap((o) => o.grupe.map((g) => g.zi)))
  if (!zile.size) return <span className="zile-fara">fără orar publicat</span>
  return (
    <span className="zile">
      <span className="ascuns">{ZILE.filter((_, i) => zile.has(i)).join(', ')}</span>
      {ZILE_SCURT.map((z, i) => <span key={z} aria-hidden="true" data-da={zile.has(i) || undefined}>{z}</span>)}
    </span>
  )
}

/** A club whose timetable is not published. */
export const FaraOrar = ({ slug, nume }: { slug: string; nume: string }) => (
  <Lipsa>
    orarul de la {nume}. Între timp, vezi <a href={`/cluburi/${slug}`}>ce cercuri are clubul</a>.
  </Lipsa>
)

/** One teacher's groups, day by day. */
export const OrarProfesor = ({ o }: { o: Orar }) => (
  <div className="orar">
    <h3>{profesor(o.prof).replace(/^p/, 'P')}</h3>
    {ZILE.map((zi, i) => {
      const grupe = o.grupe.filter((g) => g.zi === i).sort((a, b) => minute(a.start) - minute(b.start))
      if (!grupe.length) return null
      return (
        <div key={zi} className="orar-zi">
          <h4>{zi}</h4>
          <ul>
            {grupe.map((g) => (
              <li key={g.g + g.start}>
                <strong>{tipo(`${g.start}–${g.end}`)}</strong>
                <span>{[g.fel, tipo(g.varsta) || 'vârsta nu este trecută'].filter(Boolean).join(', ')}</span>
                <span>{NIVEL[g.nivel]}</span>
                <span>{tipo(g.unde)}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    })}
  </div>
)
