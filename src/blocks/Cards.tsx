import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Lang, Media } from '@/types'

/** The four product groups, each a link to its table. */
export const Cards: React.FC<{ lang: Lang; title: string; items: { title: string; text: string; href: string; image: Media }[] }> = ({ lang, title, items }) => (
  <section className="band wrap">
    <h2>{joined(title)}</h2>
    <ul className="cards">
      {items.map((c) => (
        <li key={c.href}>
          <A className="card" href={c.href}>
            <Picture lang={lang} media={c.image} />
            <h3>{c.title}</h3>
          </A>
          <p>
            <Md lang={lang}>{c.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </section>
)
