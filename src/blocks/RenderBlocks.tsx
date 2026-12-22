import React from 'react'

import { Calendar, CallList, GuideList, ReportList } from './site/Calls'
import { ContactCard, Places } from './site/Data'
import { HomeCalendar, HomeContact, HomeGuides, HomeHero, HomeNews, HomeResults } from './site/Home'
import { NewsList } from './site/News'
import { Docs, Names, People, Picture, Rows, Steps, Table, Text } from './site/Text'

/** blockType in content/pages/*.json -> component. */
const blocks = {
  calendar: Calendar,
  callList: CallList,
  contactCard: ContactCard,
  docs: Docs,
  guideList: GuideList,
  homeCalendar: HomeCalendar,
  homeContact: HomeContact,
  homeGuides: HomeGuides,
  homeHero: HomeHero,
  homeNews: HomeNews,
  homeResults: HomeResults,
  names: Names,
  newsList: NewsList,
  people: People,
  picture: Picture,
  places: Places,
  reportList: ReportList,
  rows: Rows,
  steps: Steps,
  table: Table,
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
