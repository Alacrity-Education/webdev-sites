import React from 'react'
import { Buttons } from '@/components/Md'
import { type Card, Cards, ProjectFilter } from '@/components/ProjectList'
import { getProjects } from '@/data/site'
import type { Action, Project } from '@/types'
import { formatDate } from '@/utilities/text'
import { Section, type SectionProps } from './Section'

export const toCard = (p: Project): Card => ({
  slug: p.slug,
  title: p.title,
  when: `${p.place ? `${p.place}, ` : ''}publicat pe ${formatDate(p.date)}`,
  materials: p.materials,
  kind: p.kind,
  image: { url: p.photos[0]!.image.url, width: p.photos[0]!.image.width, height: p.photos[0]!.image.height },
})

/** Projects from content/projects, newest first: all of them with a filter, or the first `limit` that show `room`. */
export async function Projects({ room, limit, actions, ...section }: SectionProps & { room?: string; limit?: number; actions?: Action[] }) {
  const cards = (await getProjects()).filter((p) => !room || p.rooms.includes(room)).map(toCard)
  return (
    <Section {...section}>
      {limit ? <Cards cards={cards.slice(0, limit)} /> : <ProjectFilter cards={cards} />}
      <Buttons actions={actions} />
    </Section>
  )
}
