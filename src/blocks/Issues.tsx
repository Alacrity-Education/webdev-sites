import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Issue = {
  n: number
  cover: Media
  date: string
  theme: string
  size: string
  pages: number
  href: string
  contents: { label: string; items: string[] }[]
}

/** Numbers of the magazine: cover, theme, download, and the table of contents to open. */
export const Issues: React.FC<SectionProps & { items: Issue[] }> = ({ items, ...section }) => (
  <Section {...section}>
    {items.map((i) => (
      <article className="issue" id={`numero-${i.n}`} key={i.n}>
        <Picture media={i.cover} />
        <div>
          <h3>
            {joined(`La Cabra n.º ${i.n}`)}
            <span>{i.date}</span>
          </h3>
          <p>{i.theme}</p>
          <p className="actions">
            <A className="btn" href={i.href}>
              {joined(`Descargar el n.º ${i.n} en PDF`)}
            </A>
            <span className="row-meta">{joined(`${i.pages} páginas, ${i.size}`)}</span>
          </p>
          <details>
            <summary>{joined(`Contenido del n.º ${i.n}`)}</summary>
            <dl>
              {i.contents.map((c, k) => (
                <div key={k}>
                  <dt>{c.label}</dt>
                  {c.items.map((t) => (
                    <dd key={t}>{t}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </details>
        </div>
      </article>
    ))}
  </Section>
)
