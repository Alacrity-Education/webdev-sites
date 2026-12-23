import React from 'react'
import { A, Md } from '@/components/Md'
import { type Model, Models } from '@/components/Models'
import { getCompany } from '@/data/site'
import type { Action } from '@/types'

type Group = { id: string; title?: string; text?: string; tall?: boolean; models: Model[] }

/** One category: its kinds of furniture, each with photos, and a link to the full list. */
export const Catalog = async ({ groups, more }: { groups: Group[]; more?: Action }) => {
  const { phone } = await getCompany()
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
          {(g.title || g.text) && (
            <div className="section-head">
              {g.title && <h2>{g.title}</h2>}
              {g.text && (
                <p>
                  <Md>{g.text}</Md>
                </p>
              )}
            </div>
          )}
          <Models models={g.models} phone={phone} tall={g.tall} />
        </section>
      ))}
      {more && (
        <p className="more">
          <A href={more.href}>{more.label}</A>
        </p>
      )}
    </div>
  )
}
