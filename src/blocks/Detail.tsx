import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

type Item = { id: string; name: string; text: string[]; points?: string[]; after?: string[] }

/** Services page: name on the left, what is done on the right. */
export const Detail: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap detail">
      {items.map((s) => (
        <section id={s.id} key={s.id}>
          <h2>{joined(s.name)}</h2>
          <div className="prose">
            <Paragraphs text={s.text} />
            {s.points && (
              <ul className="bullets">
                {s.points.map((x) => (
                  <li key={x}>{joined(x)}</li>
                ))}
              </ul>
            )}
            <Paragraphs text={s.after} />
          </div>
        </section>
      ))}
    </div>
  </div>
)
