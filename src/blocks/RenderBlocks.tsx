import React from 'react'
import type { Block, Lang } from '@/types'
import { About, Cards, ContactBand, ContactPage, Feature, Notice, Pair, Photos, Work } from './blocks'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const BLOCKS: Record<string, React.ComponentType<any>> = {
  about: About,
  cards: Cards,
  contactBand: ContactBand,
  contact: ContactPage,
  feature: Feature,
  notice: Notice,
  pair: Pair,
  photos: Photos,
  work: Work,
}

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map((b, i) => {
      const C = BLOCKS[b.blockType]
      if (!C) throw new Error(`Unknown block: ${b.blockType}`)
      return <C key={i} {...b} lang={lang} />
    })}
  </>
)
