import React from 'react'
import { A, Md, Paragraphs } from '@/components/Md'
import { Photos } from '@/components/Photos'
import { getCompany } from '@/data/site'
import type { Action, Media } from '@/types'

type Group = { id: string; title: string; text?: string[]; facts?: { label: string; text: string }[]; images: Media[]; more?: Action }

/** One room or kind of furniture: its groups (styles, mechanisms) with text and photos, and links to each group. */
export const Catalog = async ({ groups }: { groups: Group[] }) => {
  const { email } = await getCompany()
  return (
    <div className="wrap catalog">
      {groups.length > 1 && (
        <nav aria-label="Pe această pagină" className="jump">
          <ul>
            {groups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`}>{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {groups.map((g) => (
        <section aria-label={g.title} id={g.id} key={g.id}>
          <div className={g.facts ? 'catalog-text split split-top' : 'catalog-text'}>
            <div className="stack">
              {groups.length > 1 && <h2>{g.title}</h2>}
              <Paragraphs text={g.text} />
            </div>
            {g.facts && (
              <dl className="facts">
                {g.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd><Md>{f.text}</Md></dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <Photos email={email} images={g.images} />
          {g.more && (
            <p className="more">
              <A href={g.more.href}>{g.more.label}</A>
            </p>
          )}
        </section>
      ))}
    </div>
  )
}
