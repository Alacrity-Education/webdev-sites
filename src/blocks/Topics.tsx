import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'

export type Topic = { id?: string; title: string; text?: string[]; names?: string[]; after?: string[]; link?: Action }

/** Headings on the left, their text on the right. `names` are set large: machine makes, clients. */
export const Topics: React.FC<{ items: Topic[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap topics">
      {items.map((t) => (
        <section id={t.id} key={t.title}>
          <h2>{t.title}</h2>
          <div className="topic-body">
            <Paragraphs text={t.text} />
            {t.names && (
              <ul className="names">
                {t.names.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
            <Paragraphs text={t.after} />
            {t.link && (
              <p className="more">
                <A href={t.link.href}>{t.link.label}</A>
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  </div>
)
