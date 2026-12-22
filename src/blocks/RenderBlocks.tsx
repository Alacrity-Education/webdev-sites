import React from 'react'

import { Agenda } from './ccs/Agenda'
import { ClubIndex } from './ccs/ClubIndex'
import { Facade } from './ccs/Facade'
import { HallList, HallScale } from './ccs/Halls'
import {
  Callout,
  Courses,
  Docs,
  Festivals,
  NameCloud,
  People,
  PhotoStory,
  Prose,
  Steps,
  Timeline,
} from './ccs/Misc'
import { PageHero } from './ccs/PageHero'
import { Visit } from './ccs/Visit'

/** blockType in content/pages/*.json -> component. Each block draws its own section. */
const blocks = {
  agenda: Agenda,
  callout: Callout,
  clubIndex: ClubIndex,
  courses: Courses,
  docs: Docs,
  facade: Facade,
  festivals: Festivals,
  hallList: HallList,
  hallScale: HallScale,
  nameCloud: NameCloud,
  pageHero: PageHero,
  people: People,
  photoStory: PhotoStory,
  prose: Prose,
  steps: Steps,
  timeline: Timeline,
  visit: Visit,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
