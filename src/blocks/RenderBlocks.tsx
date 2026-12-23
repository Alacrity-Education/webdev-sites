import React from 'react'
import { Show } from '@/components/Show'
import type { Block } from '@/types'
import { today } from '@/utilities/site'
import { Hero } from './Hero'
import { Contacts, Courses, Facts, Gallery, Gap, Lists, Menus, Notice, Pair, Prices, Rates, Reach, Split, Steps, Words } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  contacts: Contacts,
  courses: Courses,
  facts: Facts,
  gallery: Gallery,
  gap: Gap,
  hero: Hero,
  lists: Lists,
  menus: Menus,
  notice: Notice,
  pair: Pair,
  prices: Prices,
  rates: Rates,
  reach: Reach,
  split: Split,
  steps: Steps,
  words: Words,
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, from, until, ...props }, i) => {
      const Component = BLOCKS[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      const block = <Component key={i} {...props} />
      return from || until ? (
        <Show built={today()} from={from} key={i} until={until}>
          {block}
        </Show>
      ) : (
        block
      )
    })}
  </>
)
