import React from 'react'
import { Md } from '@/components/Md'
import { T } from '@/i18n'
import { Points } from './Lists'
import type { SectionProps } from './Section'

type Area = {
  id: string
  label: string
  text?: string[]
  /** Heading of the list below, if it is not "What we do". */
  listTitle?: string
  activities?: string[]
  /** What opens on request: equipment, earlier work. */
  more?: { label: string; items: string[] }[]
}

/** The areas of one activity, each in full, with a list of them that stays in view on wide screens. */
export const Areas: React.FC<SectionProps & { items: Area[] }> = ({ lang, items }) => (
  <section className="band">
    <div className="wrap areas">
      <nav aria-label={T[lang].onPage}>
        <ul>
          {items.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`}>{a.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        {items.map((a) => (
          <section className="stack" id={a.id} key={a.id}>
            <h2>{a.label}</h2>
            {a.text?.map((p) => (
              <p key={p}>
                <Md lang={lang}>{p}</Md>
              </p>
            ))}
            {a.activities && <h3>{a.listTitle ?? T[lang].activities}</h3>}
            {a.activities && <Points items={a.activities} lang={lang} />}
            {a.more && (
              <div>
                {a.more.map((m) => (
                  <details key={m.label}>
                    <summary>{m.label}</summary>
                    <Points items={m.items} lang={lang} />
                  </details>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  </section>
)
