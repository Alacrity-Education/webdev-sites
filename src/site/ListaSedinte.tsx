'use client'

import React, { useState } from 'react'

import { decizii, hotarari, numar, simplu, type Sedinta, type Tema } from './date'
import { formatDate } from './dates'
import { A, SITE_OFICIAL, tipo } from './Text'

const TEME: [Tema | '', string][] = [
  ['', 'Toate'],
  ['tarife', 'Tarife'],
  ['buget', 'Buget și cotizații'],
  ['contracte', 'Contracte și proiecte'],
  ['organizare', 'Statut și conducere'],
]
const LISTE = {
  hotarari: { sedinte: hotarari, unu: 'O hotărâre', multe: 'hotărâri', act: 'hotărârea', exemplu: 'De exemplu: Țuțora' },
  decizii: { sedinte: decizii, unu: 'O decizie', multe: 'decizii', act: 'decizia', exemplu: 'De exemplu: organigramă' },
}
const cheie = (s: Sedinta, a: Sedinta['acte'][number], act: string) =>
  simplu(`${a.titlu} ${act} nr ${a.nr} ${formatDate(s.data)} ${s.data.split('-').reverse().join('.')}`)

/** Every decision, by meeting, with a search and a topic filter. The full list is in the exported HTML. */
export const ListaSedinte: React.FC<{ lista: keyof typeof LISTE }> = ({ lista }) => {
  const l = LISTE[lista]
  const [text, setText] = useState('')
  const [tema, setTema] = useState('')
  // Without the ending, so that "organigramă" also finds "organigramei"
  const cuvinte = simplu(text).split(' ').filter(Boolean).map((c) => (c.length > 5 ? c.replace(/[aeiu]+$/, '') : c))
  const aici = l.sedinte
    .map((s) => ({
      ...s,
      acte: s.acte.filter((a) => (!tema || a.tema === tema) && cuvinte.every((c) => cheie(s, a, l.act).includes(c))),
    }))
    .filter((s) => s.acte.length)
  const n = aici.reduce((t, s) => t + s.acte.length, 0)
  return (
    <div className="container sectiune">
      <form className="filtru" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Caută în titluri
          <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={l.exemplu} />
        </label>
        <fieldset>
          <legend>Subiect</legend>
          {TEME.map(([id, nume]) => (
            <button key={id} type="button" aria-pressed={tema === id} onClick={() => setTema(id)}>{nume}</button>
          ))}
        </fieldset>
      </form>
      <p role="status" className="mic stare-lista">
        {n ? `${numar(n, l.unu, l.multe)}, ${aici.length === 1 ? 'dintr-o ședință' : `din ${numar(aici.length, '', 'ședințe')}`}` : `Niciun rezultat. Încearcă un singur cuvânt sau alege „Toate”.`}
      </p>
      {aici.map((s) => (
        <section key={s.data + s.url + s.acte[0]!.titlu} className="sedinta">
          <div>
            <h2><time dateTime={s.data}>{tipo(formatDate(s.data))}</time></h2>
            {s.url ? (
              <A href={s.url}>Deschide documentul</A>
            ) : (
              <A href={`${SITE_OFICIAL}/#doc`}>Vezi secțiunea Documente</A>
            )}
          </div>
          <ul>
            {s.acte.map((a) => (
              <li key={a.nr}><span className="nr">{tipo(`nr. ${a.nr}`)}</span><span>{tipo(a.titlu)}</span></li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
