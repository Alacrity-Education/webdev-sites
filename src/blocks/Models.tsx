import React from 'react'
import { joined, List } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Model = { id: string; title: string; purpose: string; image?: Media; specs?: { label: string; value: string }[]; groups?: { title: string; list: string[] }[] }

/** Automation models one under the other: picture, what it is for, figures, features. */
export const Models: React.FC<{ items: Model[] }> = ({ items }) => (
  <div className="wrap models">
    {items.map((m) => (
      <section className={m.image ? 'model' : 'model no-photo'} id={m.id} key={m.id}>
        {m.image && (
          <figure>
            <Picture media={m.image} />
          </figure>
        )}
        <div>
          <h2>{m.title}</h2>
          <p className="lead">{joined(m.purpose)}</p>
          {m.specs && (
            <dl className="specs">
              {m.specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{joined(s.value)}</dd>
                </div>
              ))}
            </dl>
          )}
          {m.groups?.map((g) => (
            <div className="group" key={g.title}>
              <h3>{g.title}</h3>
              <List items={g.list} />
            </div>
          ))}
        </div>
      </section>
    ))}
  </div>
)
