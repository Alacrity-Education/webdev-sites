import React from 'react'

import { Calendar, CallList, ReportList } from './gal/Calls'
import { ContactCard, Dated, FullLogo, Gallery, InterventionList, Meetings, TerritoryBlock } from './gal/Data'
import { HomeCalls, HomeHero, HomeNews, HomeResults, HomeTerritory, HomeWho } from './gal/Home'
import { NewsList } from './gal/News'
import { Docs, People, Picture, Rows, Steps, Table, Text } from './gal/Text'

/** blockType in content/pages/*.json -> component. */
const blocks = {
  calendar: Calendar,
  callList: CallList,
  contactCard: ContactCard,
  dated: Dated,
  docs: Docs,
  gallery: Gallery,
  homeCalls: HomeCalls,
  homeHero: HomeHero,
  homeNews: HomeNews,
  homeResults: HomeResults,
  homeTerritory: HomeTerritory,
  homeWho: HomeWho,
  interventionList: InterventionList,
  logo: FullLogo,
  meetings: Meetings,
  newsList: NewsList,
  people: People,
  picture: Picture,
  reportList: ReportList,
  rows: Rows,
  steps: Steps,
  table: Table,
  territoryMap: TerritoryBlock,
  text: Text,
}

export type Block = { blockType: keyof typeof blocks } & Record<string, unknown>

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks: layout }) => (
  <>
    {layout.map(({ blockType, ...props }, i) => {
      const Component = blocks[blockType] as
        | React.ComponentType<Record<string, unknown>>
        | undefined
      if (!Component) throw new Error(`Unknown blockType "${blockType}" in content/pages`)
      return <Component key={i} {...props} />
    })}
  </>
)
