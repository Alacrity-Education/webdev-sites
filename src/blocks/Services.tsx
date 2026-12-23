import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'

type Props = { title: string; text?: string[]; linked?: boolean; actions?: Action[] }

/** The company's services by name: heading on the left, large rows on the right.
 *  `linked` on the front page, where each row leads to the same row of the services page. */
export async function Services({ title, text, linked, actions }: Props) {
  const { items } = await getGlobal<{ items: { id: string; title: string }[] }>('services')
  return (
    <section className="band">
      <div className="wrap services">
        <div className="prose">
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <Buttons actions={actions} />
        </div>
        <ul>
          {items.map((s) => (
            <li id={linked ? undefined : s.id} key={s.id}>
              {linked ? <a href={`/servicii#${s.id}`}>{joined(s.title)}</a> : <span>{joined(s.title)}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
