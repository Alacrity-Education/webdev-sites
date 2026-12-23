import React from 'react'
import { joined } from '@/components/Md'
import { getLocal } from '@/data/site'
import type { Lang } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; items: { work: string; place?: string }[] }

/** The company's list of works, in its own four groups: the work, then where or for whom. */
export async function Works({ lang, ...section }: SectionProps & { lang: Lang }) {
  const groups = await getLocal<Group[]>('works', lang)
  return (
    <Section {...section}>
      {groups.map((g) => (
        <div className="works" key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.items.map((w) => (
              <li key={w.work + w.place}>
                <span>{joined(w.work)}</span>
                {w.place && <span className="works-place">{joined(w.place)}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
