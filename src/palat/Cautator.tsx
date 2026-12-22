'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'

import { cercuri, culoareDomeniu, domenii, locuri, numeLoc, type Cerc } from './date'
import { Disc } from './Disc'

const Element: React.FC<{ cerc: Cerc }> = ({ cerc }) => (
  <li>
    <Link href={`/cercuri/${cerc.slug}`} className="cerc-rand">
      <Disc desen={cerc.desen} culoare={culoareDomeniu(cerc.domeniu)} />
      <span>
        <span className="cerc-nume">{cerc.nume}</span>
        <span className="cerc-loc">
          {numeLoc(cerc.loc)}
          {cerc.varsta && `, ${cerc.varsta}`}
        </span>
        <span className="cerc-prof">{cerc.profesor}</span>
      </span>
    </Link>
  </li>
)

const Filtru: React.FC<{
  intrebare: string
  optiuni: { id: string; nume: string }[]
  ales: string
  alege: (id: string) => void
}> = ({ intrebare, optiuni, ales, alege }) => (
  <fieldset className="filtru">
    <legend>{intrebare}</legend>
    <div>
      {optiuni.map((o) => (
        <button key={o.id} type="button" aria-pressed={ales === o.id} onClick={() => alege(o.id)}>
          {o.nume}
        </button>
      ))}
    </div>
  </fieldset>
)

const cate = (n: number) =>
  n === 0 ? 'Niciun cerc' : n === 1 ? 'Un cerc' : `${n} ${n >= 20 ? 'de ' : ''}cercuri`

/**
 * Every circle, grouped by area, with two filters. The full list is in the
 * exported HTML, so it also works without JavaScript. The choice is kept in the
 * address (?loc=onesti&domeniu=sport), which other pages link to.
 */
export const Cautator: React.FC = () => {
  const [loc, setLoc] = useState('')
  const [domeniu, setDomeniu] = useState('')

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const l = q.get('loc') ?? ''
    const d = q.get('domeniu') ?? ''
    if (locuri.some((x) => x.id === l)) setLoc(l)
    if (domenii.some((x) => x.id === d)) setDomeniu(d)
  }, [])

  const alege = (l: string, d: string) => {
    setLoc(l)
    setDomeniu(d)
    const q = new URLSearchParams()
    if (l) q.set('loc', l)
    if (d) q.set('domeniu', d)
    window.history.replaceState(null, '', q.size ? `?${q}` : window.location.pathname)
  }

  const gasite = cercuri.filter((c) => (!loc || c.loc === loc) && (!domeniu || c.domeniu === domeniu))

  return (
    <div className="cautator">
      <div className="filtre">
        <Filtru
          intrebare="Unde?"
          optiuni={[{ id: '', nume: 'Oriunde' }, ...locuri]}
          ales={loc}
          alege={(id) => alege(id, domeniu)}
        />
        <Filtru
          intrebare="Ce îți place?"
          optiuni={[{ id: '', nume: 'Orice' }, ...domenii]}
          ales={domeniu}
          alege={(id) => alege(loc, id)}
        />
      </div>
      <p className="numar" role="status">
        {cate(gasite.length)}
        {loc && ` la ${numeLoc(loc)}`}
      </p>
      {gasite.length === 0 && (
        <p>
          Nu există un astfel de cerc aici în oferta 2026–2027.{' '}
          <button type="button" className="legatura" onClick={() => alege('', domeniu)}>
            Caută în toate localitățile
          </button>
        </p>
      )}
      {domenii.map((d) => {
        const aici = gasite.filter((c) => c.domeniu === d.id)
        if (!aici.length) return null
        return (
          <section key={d.id} className="grupa">
            <h2>{d.nume}</h2>
            <ul className="cerc-lista">
              {aici.map((c) => (
                <Element key={c.slug} cerc={c} />
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
