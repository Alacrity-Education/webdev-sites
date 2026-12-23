import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

type Item = { id: string; name: string; text: string[]; by?: string }

/** Services page: name, what is done, and the authorisation where the company states one. */
export const Detail: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap detail">
      {items.map((s) => (
        <section id={s.id} key={s.id}>
          <h2>{joined(s.name)}</h2>
          <div>
            <Paragraphs text={s.text} />
            {s.by && (
              <p className="detail-by">
                <span>Autorizare:</span> {s.by}
              </p>
            )}
          </div>
        </section>
      ))}
    </div>
  </div>
)
