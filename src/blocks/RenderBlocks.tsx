import React from 'react'
import { getContact, getUi } from '@/data/site'
import type { Block, Contact, Lang, Ui } from '@/types'
import { Album, ContactDetails, Facts, Offer, Placeholder, Prose, Split, Table, Tiles } from './blocks'

/** `blockType` in content/pages/*.json → component. The other fields are the component's props. */
const BLOCKS = {
  album: Album,
  contact: ContactDetails,
  facts: Facts,
  offer: Offer,
  placeholder: Placeholder,
  prose: Prose,
  split: Split,
  table: Table,
  tiles: Tiles,
} as unknown as Record<string, React.ComponentType<Record<string, unknown> & { ui: Ui; contact: Contact }>>

export async function RenderBlocks({ blocks, lang }: { blocks: Block[]; lang: Lang }) {
  const [ui, contact] = await Promise.all([getUi(lang), getContact(lang)])
  return (
    <>
      {blocks.map(({ blockType, ...props }, i) => {
        const Component = BLOCKS[blockType]
        if (!Component) throw new Error(`content/pages: unknown blockType "${blockType}"`)
        return <Component key={i} {...props} contact={contact} ui={ui} />
      })}
    </>
  )
}
