import React from 'react'
import type { Lang } from '@/i18n'
import type { Block } from '@/types'
import { PointsBlock } from './Points'
import { Clauses, Facts, List, Photo, Placeholder, Text } from './Simple'
import { TestsBlock, TestsTeaser } from './Tests'
import { Visit } from './Visit'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, unknown> = {
  clauses: Clauses,
  facts: Facts,
  list: List,
  photo: Photo,
  placeholder: Placeholder,
  points: PointsBlock,
  tests: TestsBlock,
  testsTeaser: TestsTeaser,
  text: Text,
  visit: Visit,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} lang={lang} />
    })}
  </>
)
