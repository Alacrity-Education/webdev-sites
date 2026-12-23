import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { type Work, WorkCards } from '@/components/WorkCards'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Source = { title: string; text?: string; photos: Media[]; cover?: Media }

/** Only what the browser needs of each photo. */
const slim = ({ id, alt, url, width, height }: Media): Media => ({ id, alt, url, width, height })

/** The company's works, one card each; a card opens all the photos of that work. */
export const Works: React.FC<SectionProps & { works: Source[]; actions?: Action[] }> = ({ works, actions, ...section }) => {
  const list: Work[] = works.map((w) => ({ title: w.title, text: w.text && joined(w.text), cover: slim(w.cover ?? w.photos[0]!), photos: w.photos.map(slim) }))
  return (
    <Section {...section}>
      <WorkCards works={list} />
      <Buttons actions={actions} />
    </Section>
  )
}
