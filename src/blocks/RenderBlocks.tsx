import React from 'react'
import type { Block } from '@/types'
import { ContactDetails } from './ContactDetails'
import { Opening } from './Opening'
import { Portfolio, Projects } from './Portfolio'
import { Partners, PhotoText, Points, ServiceIndex, Services, Team, Values } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  contactDetails: ContactDetails,
  opening: Opening,
  partners: Partners as AnyBlock,
  photoText: PhotoText as AnyBlock,
  points: Points as AnyBlock,
  portfolio: Portfolio,
  projects: Projects,
  serviceIndex: ServiceIndex as AnyBlock,
  services: Services as AnyBlock,
  team: Team as AnyBlock,
  values: Values as AnyBlock,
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
