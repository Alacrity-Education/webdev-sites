import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

type Side = { title: string; figure?: string; text?: string[]; items?: string[]; note?: string; actions?: Action[] }

/** Two sets of conditions side by side: the call-out fee and the subscription. */
export const Terms: React.FC<{ id?: string; tone?: 'pale'; sides: Side[] }> = ({ id, tone, sides }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap terms">
      {sides.map((s) => (
        <div key={s.title}>
          <h2>{joined(s.title)}</h2>
          {s.figure && <p className="figure">{s.figure}</p>}
          <Paragraphs text={s.text} />
          {s.items && (
            <ul className="ticks">
              {s.items.map((t) => (
                <li key={t}>
                  <Md>{t}</Md>
                </li>
              ))}
            </ul>
          )}
          {s.note && (
            <p className="note">
              <Md>{s.note}</Md>
            </p>
          )}
          <Buttons actions={s.actions} />
        </div>
      ))}
    </div>
  </section>
)
