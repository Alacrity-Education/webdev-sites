import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Article = { date: string; source: string; title: string; text: string; href: string }

/** Articles that name the company: when, where, one sentence, and the excerpt on the company's site. */
export const Press: React.FC<SectionProps & { articles: Article[] }> = ({ articles, ...section }) => (
  <Section {...section}>
    <ul className="press">
      {articles.map((a) => (
        <li key={a.href}>
          <p className="press-meta">
            {joined(a.date)}
            <br />
            {a.source}
          </p>
          <div>
            <h3>{joined(a.title)}</h3>
            <p>{joined(a.text)}</p>
            <p>
              <A href={a.href}>Citiți fragmentul</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
