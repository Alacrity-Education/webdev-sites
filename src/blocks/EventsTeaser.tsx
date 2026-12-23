import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Framed } from '@/components/Picture'
import type { Action, Photo } from '@/types'

/** A few past events with their years, beside a photo, on the navy band. */
export const EventsTeaser: React.FC<{ title: string; text?: string[]; rows: { year: string; what: string; where: string }[]; actions: Action[]; photo?: Photo }> = ({
  title,
  text,
  rows,
  actions,
  photo,
}) => (
  <section className="band tone-navy">
    <div className={photo ? 'wrap teaser' : 'wrap'}>
      {photo && <Framed photo={photo} />}
      <div className="stack">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
        </div>
        <ul className="teaser-rows">
          {rows.map((r) => (
            <li key={r.year + r.what}>
              <strong>{r.year}</strong>
              <span>
                {joined(r.what)}, {joined(r.where)}
              </span>
            </li>
          ))}
        </ul>
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
