import React from 'react'
import type { Block } from '@/types'
import { Baskets } from './Baskets'
import { ContactData } from './ContactData'
import { Events } from './Events'
import { EventsTeaser } from './EventsTeaser'
import { Kinds } from './Kinds'
import { Offer } from './Offer'
import { Photos } from './Photos'
import { Places } from './Places'
import { PlacesTeaser } from './PlacesTeaser'
import { TextColumns } from './TextColumns'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  baskets: Baskets,
  contactData: ContactData,
  events: Events,
  eventsTeaser: EventsTeaser,
  kinds: Kinds,
  offer: Offer,
  photos: Photos,
  places: Places,
  placesTeaser: PlacesTeaser,
  textColumns: TextColumns,
} as unknown as Record<string, React.ComponentType<Record<string, unknown>>>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map(({ blockType, ...props }, i) => {
      const Component = BLOCKS[blockType]
      if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
      return <Component key={i} {...props} />
    })}
  </>
)
