'use client'
import React from 'react'
import type { Show } from './content'
import { count } from './labels'
import { Pic } from './Pic'
import { Chips, NextDate, usePick } from './Programme'

export type CardShow = Pick<Show, 'slug' | 'title' | 'kind' | 'by' | 'sessions' | 'poster' | 'photo'> & {
  director?: string
}

export function Repertoire({ shows }: { shows: CardShow[] }) {
  const pick = usePick()
  const list = shows.filter((s) => pick === 'toate' || s.kind === pick)
  return (
    <>
      <Chips pick={pick} />
      <p className="count" aria-live="polite">
        {count(list.length)}, în ordine alfabetică
      </p>
      <ul className="cards">
        {list.map((s) => (
          <li key={s.slug} className="card">
            <div className="card-img">
              {(s.poster ?? s.photo) && (
                <Pic photo={(s.poster ?? s.photo)!} sizes="(min-width: 1024px) 270px, 45vw" alt="" />
              )}
            </div>
            <h2>
              <a href={`/repertoriu/${s.slug}`}>{s.title}</a>
            </h2>
            {s.director && <p>{s.director}</p>}
            <NextDate sessions={s.sessions} />
          </li>
        ))}
      </ul>
    </>
  )
}
