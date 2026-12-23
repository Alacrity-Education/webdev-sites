import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** One piece photographed at several stages of its restoration, then links to the categories. */
export const Stages: React.FC<
  SectionProps & { stages: { image: Media; text: string }[]; lists: { title: string; links: Action[] }[] }
> = ({ stages, lists, ...band }) => (
  <Section {...band}>
    <ol className="stages">
      {stages.map((s) => (
        <li key={s.text}>
          <Picture media={s.image} />
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
    <div className="link-lists">
      {lists.map((l) => (
        <div key={l.title}>
          <h3>{l.title}</h3>
          <ul>
            {l.links.map((a) => (
              <li key={a.href}>
                <A href={a.href}>{a.label}</A>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
