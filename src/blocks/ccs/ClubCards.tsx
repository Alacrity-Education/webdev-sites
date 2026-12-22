import React from 'react'

import { getClubs, type Club, type LinkItem } from '@/components/ccs/content'
import { ClubCard, Section } from '@/components/ccs/ui'

/** All clubs, or the ones listed in `clubs` as smaller cards. */
export const ClubCards = async ({
  heading,
  lead,
  clubs,
  link,
}: {
  heading?: string
  lead?: string
  clubs?: Club[]
  link?: LinkItem
}) => (
  <Section heading={heading} lead={lead} link={link}>
    <ul className={clubs ? 'cards cards--small' : 'cards'}>
      {(clubs ?? (await getClubs())).map((c) => (
        <ClubCard key={c.slug} club={c} short={!!clubs} as={heading ? 'h3' : 'h2'} />
      ))}
    </ul>
  </Section>
)
