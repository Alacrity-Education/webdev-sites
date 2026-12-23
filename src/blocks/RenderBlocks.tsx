import React from 'react'
import type { Block } from '@/types'
import { Certificates } from './Certificates'
import { Contact } from './Contact'
import { Equipment } from './Equipment'
import { PointsBlock } from './Points'
import { Profiles, ProfilesTeaser } from './Profiles'
import { Questionnaires } from './Questionnaires'
import { ScheduleBlock } from './Schedule'
import { Facts, Photo, Placeholder, Text } from './Simple'
import { TestsBlock } from './Tests'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  certificates: Certificates,
  contact: Contact,
  equipment: Equipment,
  facts: Facts,
  photo: Photo,
  placeholder: Placeholder,
  points: PointsBlock,
  profiles: Profiles,
  profilesTeaser: ProfilesTeaser,
  questionnaires: Questionnaires,
  schedule: ScheduleBlock,
  tests: TestsBlock,
  text: Text,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
