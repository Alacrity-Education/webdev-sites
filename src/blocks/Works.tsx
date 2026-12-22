import React from 'react'
import type { Action } from '@/types'
import { Buttons } from '@/components/Md'
import { WORKS } from '@/data/works'
import { Section, type SectionProps } from './Section'
import { WorkList } from './WorkList'

/** All works with a filter, or only the named ones (`names`), without it. */
export const Works: React.FC<SectionProps & { names?: string[]; actions?: Action[] }> = ({ names, actions, ...section }) => {
  const items = names
    ? names.map((n) => {
        const w = WORKS.find((x) => x.name === n)
        if (!w) throw new Error(`content/works.json: no work named "${n}"`)
        return w
      })
    : WORKS
  return (
    <Section {...section}>
      <WorkList filter={!names} items={items} />
      <Buttons actions={actions} />
    </Section>
  )
}
