'use client'
import React, { useState } from 'react'
import type { Action, Group } from '@/types'
import { whatsapp } from '@/utilities/whatsapp'

const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** Every product group with its parts and brands, an index beside them and a search over all three. */
export const Catalog: React.FC<{ groups: Group[]; number: string; phone: Action }> = ({ groups, number, phone }) => {
  const [q, setQ] = useState('')
  const words = plain(q).split(/\s+/).filter(Boolean)
  const shown = groups
    .map((g) => ({ ...g, parts: g.parts.filter((p) => words.every((w) => plain(`${g.title} ${p.name} ${p.brands ?? ''}`).includes(w))) }))
    .filter((g) => g.parts.length)
  const count = shown.reduce((n, g) => n + g.parts.length, 0)

  return (
    <div className="catalog">
      <div className="catalog-side">
        <p className="search">
          <label htmlFor="cauta">Căutați o piesă sau o marcă</label>
          <input autoComplete="off" id="cauta" onChange={(e) => setQ(e.target.value)} placeholder="de exemplu: Sachs" type="search" value={q} />
        </p>
        <p aria-live="polite" className="muted found">
          {words.length > 0 && (count === 1 ? 'Un rezultat' : count ? `${count} rezultate` : '')}
        </p>
        <nav aria-label="Grupe de piese">
          <ul>
            {shown.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="catalog-groups">
        {shown.map((g) => (
          <section id={g.id} key={g.id}>
            <h2>{g.title}</h2>
            <dl className="parts">
              {g.parts.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.brands ?? <span className="muted">marca nu este publicată</span>}</dd>
                </div>
              ))}
            </dl>
            <p>
              <a href={whatsapp(number, `Bună ziua, caut o piesă din grupa ${g.title}.\nVehiculul: \nPiesa sau codul: `)}>
                Întrebați pe WhatsApp<span className="sr"> despre grupa {g.title}</span>
              </a>
            </p>
          </section>
        ))}
        {!shown.length && (
          <p className="lead">
            Nu am găsit „{q.trim()}” în listă. Sunați la{' '}
            <a href={phone.href}>{phone.label}</a> sau{' '}
            <a href={whatsapp(number, `Bună ziua, caut o piesă: ${q.trim()}.\nVehiculul: `)}>întrebați pe WhatsApp</a>.
          </p>
        )}
      </div>
    </div>
  )
}
