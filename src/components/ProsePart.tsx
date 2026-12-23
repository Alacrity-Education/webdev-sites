import React from 'react'
import type { Prose } from '@/types'
import { A, Md, Paragraphs } from './Md'

/** A heading with text, a list and a link. */
export const ProsePart: React.FC<{ s: Prose }> = ({ s }) => {
  const List = s.ordered ? 'ol' : 'ul'
  return (
    <section id={s.id}>
      <h2>{s.title}</h2>
      <Paragraphs text={s.text} />
      {s.list && (
        <List className={s.ordered ? 'numbers' : 'dots'}>
          {s.list.map((l, i) => (
            <li key={i}>
              <Md>{l}</Md>
            </li>
          ))}
        </List>
      )}
      <Paragraphs text={s.after} />
      {s.link && (
        <p>
          <A className="more" href={s.link.href}>
            {s.link.label}
          </A>
        </p>
      )}
    </section>
  )
}
