import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { VolumeChart } from '@/components/VolumeChart'
import { getCategories } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Every unit with a published load volume, on one scale. */
export const Finder: React.FC<SectionProps & { note?: string; actions?: Action[] }> = async ({ note, actions, ...section }) => {
  const groups = (await getCategories())
    .map(({ slug, title, models }) => ({
      slug,
      title,
      models: models.flatMap((m) => (m.volume ? [{ name: m.name, slug: m.slug, volume: m.volume }] : [])),
    }))
    .filter((g) => g.models.length)
  return (
    <Section {...section}>
      <VolumeChart groups={groups} />
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </Section>
  )
}
