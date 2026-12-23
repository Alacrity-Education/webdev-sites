import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Item = { id: string; title: string; media?: Media; text: string[]; specs: { title: string; text: string }[] }
type Group = { id: string; title: string; items: Item[] }

/** The products: name, what it is made of, and a sample where the company shows one. */
export const Catalog: React.FC<{ groups: Group[] }> = ({ groups }) => (
  <div className="wrap catalog">
    {groups.map((g) => (
      <section id={g.id} key={g.id}>
        <h2>{g.title}</h2>
        {g.items.map((i) => (
          <article id={i.id} key={i.id}>
            <h3>{i.title}</h3>
            {i.media && <Picture media={i.media} sizes="(min-width: 64rem) 18rem, (min-width: 40rem) 16rem, 92vw" />}
            <div>
              <Paragraphs text={i.text} />
              {i.specs.length > 0 && (
                <dl>
                  {i.specs.map((s) => (
                    <div key={s.title}>
                      <dt>{s.title}</dt>
                      <dd>{joined(s.text)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </article>
        ))}
      </section>
    ))}
  </div>
)
