import React from 'react'
import { getWorks } from '@/data/site'
import { UI } from '@/i18n'
import type { Work } from '@/types'
import { Gallery } from './Gallery'
import { Section, type SectionProps } from './Section'

export async function Works({
  all,
  works,
  ...section
}: SectionProps & { all?: boolean; works?: Work[] }) {
  const { lang } = section
  const t = UI[lang]
  const list = all ? await getWorks() : works!
  return (
    <Section {...section}>
      <Gallery
        heading={section.title ? 'h3' : 'h2'}
        items={list.map((w) => ({
          slug: w.slug,
          title: w.title[lang],
          place: w.place[lang],
          model: w.model,
          section: w.section,
        }))}
        t={{
          model: t.model,
          section: t.section,
          modelAlt: t.modelAlt,
          sectionAlt: t.sectionAlt,
          open: t.open,
          close: t.close,
          prev: t.prev,
          next: t.next,
        }}
      />
    </Section>
  )
}
