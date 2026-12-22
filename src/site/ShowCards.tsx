import React from 'react'
import type { Show } from './content'
import { Pic } from './Pic'

export const ShowCards = ({ shows }: { shows: Show[] }) => (
  <ul className="cards">
    {shows.map((s) => (
      <li key={s.slug} className="card">
        <Pic photo={s.poster} sizes="(min-width: 900px) 280px, (min-width: 640px) 30vw, 45vw" alt="" />
        <h3>
          <a href={`/spectacole/${s.slug}`}>{s.title}</a>
        </h3>
        <p>{s.by}</p>
        <p className="soft">
          {[s.audience, s.duration, `premieră: ${s.premiere}`].filter(Boolean).join(' · ')}
        </p>
      </li>
    ))}
  </ul>
)
