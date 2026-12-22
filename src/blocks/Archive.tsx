import React from 'react'
import { getArchive } from '@/data/site'
import { ArchiveList } from './ArchiveList'
import { Section, type SectionProps } from './Section'

/** Every post of the official site, from content/globals/archive.json. */
export async function Archive(section: SectionProps) {
  const { posts } = await getArchive()
  return (
    <Section {...section}>
      <ArchiveList posts={posts} />
    </Section>
  )
}
