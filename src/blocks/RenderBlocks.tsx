import React from 'react'

import { noBreak } from '@/utilities/noBreak'

import {
  Anthem,
  Cards,
  Closing,
  Files,
  Gallery,
  Hero,
  Lists,
  Notice,
  PageHead,
  Prose,
  Rows,
} from './Site'

/** `blockType` in content/pages/*.json → component. The fields are the component's props. */
const blockComponents = {
  anthem: Anthem,
  cards: Cards,
  closing: Closing,
  files: Files,
  gallery: Gallery,
  hero: Hero,
  lists: Lists,
  notice: Notice,
  pageHead: PageHead,
  prose: Prose,
  rows: Rows,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export type SiteBlock = { blockType: string } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: SiteBlock[] }> = ({ blocks }) =>
  blocks.map(({ blockType, ...props }, index) => {
    const Block = blockComponents[blockType]
    if (!Block) throw new Error(`content/pages: unknown blockType "${blockType}"`)
    return <Block key={index} {...noBreak(props)} />
  })
