import React from 'react'

import { CallList, ResultList } from './flag/Calls'
import { HomeCalls, HomeContact, HomeHero, HomeNews, HomeProgramme, HomeStatus, HomeTerritory } from './flag/Home'
import { ContactCard, Dated, Gallery } from './flag/Lists'
import { Docs, Names, Picture, Rows, Table, Text } from './flag/Text'

/** blockType in content/pages/*.json -> component. */
const blocks = {
  callList: CallList,
  contactCard: ContactCard,
  dated: Dated,
  docs: Docs,
  gallery: Gallery,
  homeCalls: HomeCalls,
  homeContact: HomeContact,
  homeHero: HomeHero,
  homeNews: HomeNews,
  homeProgramme: HomeProgramme,
  homeStatus: HomeStatus,
  homeTerritory: HomeTerritory,
  names: Names,
  picture: Picture,
  resultList: ResultList,
  rows: Rows,
  table: Table,
  text: Text,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as React.ComponentType<Record<string, unknown>> | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
