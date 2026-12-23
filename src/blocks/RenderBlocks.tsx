import React from 'react'
import type { Block } from '@/types'
import { Contact } from './Contact'
import { Devices, Gallery, People, Prices } from './Data'
import { Glossary } from './Glossary'
import { Cards, Facts, List, Notice, Placeholder, Split, Text } from './Simple'

const blocks: Record<string, React.FC<never>> = {
  cards: Cards,
  contact: Contact,
  devices: Devices,
  facts: Facts,
  gallery: Gallery,
  glossary: Glossary,
  list: List,
  notice: Notice,
  people: People,
  placeholder: Placeholder,
  prices: Prices,
  split: Split,
  text: Text,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: list }) => (
  <>
    {list.map((block, i) => {
      const Component = blocks[block.blockType] as React.FC<Block> | undefined
      if (!Component) throw new Error(`content: there is no block "${block.blockType}"`)
      return (
        <section className={`band ${block.tone ?? 'plain'}`} id={block.id} key={i}>
          <div className="wrap">
            <Component {...block} />
          </div>
        </section>
      )
    })}
  </>
)
