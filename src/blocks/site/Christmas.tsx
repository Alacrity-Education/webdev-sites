import React from 'react'

import { getChristmas, getFooter, type Img } from '@/components/site/content'
import { nb, Section, type Common } from '@/components/site/ui'

import { ChristmasProgramme } from './ChristmasProgramme'

/** The Christmas programme, from content/globals/craciun.json. The browser decides what has ended. */
export const Christmas: React.FC<Common & { image?: Img; page?: boolean }> = async ({ image, page, ...rest }) => {
  const programme = await getChristmas()
  const { riding } = (await getFooter()).contact
  return (
    <Section {...rest}>
      <ChristmasProgramme
        invitation={nb(programme.invitation)}
        items={programme.items}
        phone={{ label: nb(riding.number), href: riding.href }}
        page={page}
        image={image}
      />
    </Section>
  )
}
