import React from 'react'
import { A, Buttons } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Shot } from '@/components/Shot'
import { coverOf, getCategories, hrefOf, itemsOf } from '@/data/site'
import { articles } from '@/utilities/count'
import type { Action, Category, Media } from '@/types'
import { Section, type SectionProps } from './Section'

const Count: React.FC<{ c: Category }> = ({ c }) => {
  const n = itemsOf(c).length
  return (
    <span className="muted">
      <span aria-hidden>{n}</span>
      <span className="sr">{articles(n)}</span>
    </span>
  )
}

/** The categories of one group. With pictures, or (`wall`) as names under one wide photo. */
export async function Groups({ group, wall, caption, actions, ...section }: SectionProps & { group: Category['group']; wall?: Media; caption?: string; actions?: Action[] }) {
  const list = await getCategories(group)
  return (
    <Section {...section}>
      {wall && (
        <figure className="wall">
          <Picture media={wall} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )}
      <ul className={wall ? 'names' : group === 'ridicare' ? 'groups tint' : 'groups'}>
        {list.map((c) => (
          <li key={c.slug}>
            <A href={hrefOf(c)}>
              {!wall && <span className="shot">{coverOf(c) && <Shot alt="" shot={coverOf(c)!} />}</span>}
              <span>{c.title}</span> <Count c={c} />
            </A>
          </li>
        ))}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
