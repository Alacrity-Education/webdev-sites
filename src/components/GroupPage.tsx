import React from 'react'
import { Machines } from '@/blocks/Machines'
import { Order } from '@/blocks/Order'
import { Prose } from '@/blocks/Prose'
import type { MachineGroup } from '@/types'
import { Crumbs } from './Crumbs'
import { Hero } from './Hero'

/** One kind of machine: the models, then how the system works and the coffee for it. */
export const GroupPage: React.FC<{ group: MachineGroup }> = ({ group }) => (
  <>
    <Hero hero={{ title: group.title, lead: group.lead }}>
      <Crumbs items={[{ label: 'Toate espresoarele', href: '/espresoare' }]} />
    </Hero>
    <Machines group={group.slug} where={group.slug === 'automate'} />
    <Prose actions={[group.supply]} text={group.text.length ? group.text : undefined} title="Cafeaua potrivită" tone="pale" />
    <Order title="Cum comandați" />
  </>
)
