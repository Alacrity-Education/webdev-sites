import React from 'react'
import { Md } from '@/components/Md'
import { WorkCards } from '@/components/WorkCards'
import { getWorks, workPath } from '@/data/site'
import type { SectionName } from '@/types'
import { Section, type SectionProps } from './Section'

/** Cards for the works of one section: all of them, or the first `limit`. */
export async function Works({ section, limit, filter, note, ...band }: SectionProps & { section: SectionName; limit?: number; filter?: boolean; note?: string }) {
  const works = (await getWorks(section)).slice(0, limit)
  const cards = works.map((w) => ({
    href: workPath(w),
    title: w.title,
    original: w.original,
    summary: w.summary,
    group: w.group,
    cover: w.cover,
  }))
  return (
    <Section {...band}>
      <WorkCards cards={cards} groups={filter ? [...new Set(works.map((w) => w.group))] : undefined} heading={band.title ? 'h3' : 'h2'} />
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
