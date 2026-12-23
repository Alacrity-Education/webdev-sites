import React from 'react'
import type { Block } from '@/types'
import { ContactDetails } from './ContactDetails'
import { Opening, Plans, Selected, Services } from './Home'
import { Portfolio } from './Portfolio'
import { Columns, PlanList, Rows, Text } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  columns: Columns as AnyBlock,
  contactDetails: ContactDetails,
  opening: Opening as AnyBlock,
  planList: PlanList as AnyBlock,
  plans: Plans as AnyBlock,
  portfolio: Portfolio,
  rows: Rows as AnyBlock,
  selected: Selected,
  services: Services as AnyBlock,
  text: Text as AnyBlock,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
