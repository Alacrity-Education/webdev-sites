'use client'
import React, { useState } from 'react'

import type { Leave, NotaryOffice, Town } from './content'
import { OnLeave } from './live'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const KIND = { BIN: 'Birou individual notarial', SPN: 'Societate profesională notarială' }
type Listed = Town & { id: string }

const words = (o: NotaryOffice, town: string) =>
  plain([o.name, o.people, o.locality, o.locality ? '' : town, o.address].filter(Boolean).join(' '))

const Card: React.FC<{ office: NotaryOffice; town: string; leave?: Leave }> = ({ office: o, town, leave }) => {
  const place = [o.address, [o.postcode, o.locality ?? town].filter(Boolean).join(' ')].filter(Boolean).join(', ').replace(/(nr|ap|bl|sc|et)\. /g, '$1.\u00a0')
  return (
    <li className="card notary">
      <h4>{o.name}</h4>
      <p className="small">
        {KIND[o.kind]}
        {o.people && `: ${o.people}`}
      </p>
      <p>{place}</p>
      {o.phones.length || o.emails?.length ? (
        <p className="notary__contact">
          {o.phones.map((t) => (
            <a key={t} href={`tel:${t.replace(/ /g, '')}`}>
              {t}
            </a>
          ))}
          {o.emails?.map((e) => (
            <a key={e} href={`mailto:${e}`}>
              {e}
            </a>
          ))}
        </p>
      ) : (
        <p className="small">Telefon: de completat</p>
      )}
      {leave && <OnLeave leave={leave} />}
    </li>
  )
}

/** Every office by town. Works without JavaScript; the field narrows the list by town or name. */
export const NotaryFinder: React.FC<{ towns: Listed[]; leaves: Leave[] }> = ({ towns, leaves }) => {
  const [text, setText] = useState('')
  const q = plain(text).split(/[\s,-]+/).filter(Boolean)
  const match = (town: string) => (o: NotaryOffice) => {
    const w = words(o, town)
    return q.every((k) => w.includes(k))
  }
  const shown = towns
    .map((t) => ({ ...t, offices: t.offices.filter(match(t.name)), secondary: t.secondary.filter(match(t.name)) }))
    .filter((t) => t.offices.length || t.secondary.length)
  const count = shown.reduce((n, t) => n + t.offices.length + t.secondary.length, 0)
  // The leave page writes a name without the hyphens the list of offices uses.
  const bare = (n: string) => n.replace(/-/g, ' ')
  const leaveOf = (name: string) => leaves.find((l) => bare(l.name) === bare(name))
  return (
    <div className="finder">
      <label className="finder__search">
        <span>Caută după localitate sau nume</span>
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" />
      </label>
      <p className="small" role="status">
        {q.length
          ? count
            ? `Sedii găsite: ${count}`
            : 'Niciun sediu găsit. Încercați doar numele localității sau registrul național de mai jos.'
          : 'De exemplu: Rădăuți, Bucecea, Iordache.'}
      </p>
      <nav aria-label="Localități">
        <ul className="chips">
          {towns.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} onClick={() => setText('')}>
                {t.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {shown.map((t) => (
        <section key={t.id} id={t.id} className="town" aria-labelledby={`${t.id}-titlu`}>
          <h3 id={`${t.id}-titlu`}>
            {t.name} <span>județul {t.county}</span>
          </h3>
          {t.offices.length > 0 && (
            <ul className="cards">
              {t.offices.map((o) => (
                <Card key={o.name} office={o} town={t.name} leave={leaveOf(o.name)} />
              ))}
            </ul>
          )}
          {t.secondary.length > 0 && (
            <>
              <p className="town__more">Sedii secundare în apropiere</p>
              <ul className="cards">
                {t.secondary.map((o) => (
                  <Card key={o.name + o.locality} office={o} town={t.name} />
                ))}
              </ul>
            </>
          )}
        </section>
      ))}
    </div>
  )
}
