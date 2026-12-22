import React from 'react'
import type { Block, Lang } from '@/types'
import { Hero } from './Hero'
import { Facilities, Rates, RoomDetail, RoomGallery, Rooms } from './Rooms'
import { Contact, Gallery, Gap, Location, Split } from './Simple'

type AnyBlock = (props: never) => React.ReactNode | Promise<React.ReactNode>

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS: Record<string, AnyBlock> = {
  contact: Contact,
  facilities: Facilities,
  gallery: Gallery as AnyBlock,
  gap: Gap,
  hero: Hero as AnyBlock,
  location: Location,
  rates: Rates,
  room: RoomDetail,
  roomGallery: RoomGallery,
  rooms: Rooms,
  split: Split,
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
