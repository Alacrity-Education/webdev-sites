import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, ServiceGroups } from '@/types'
import { Section, type SectionProps } from './Section'

/** The ten services in two groups. `brief` is the plain list of the home page; otherwise each has its drawing. */
export const Services: React.FC<SectionProps & { brief?: boolean; actions?: Action[] }> = async ({ brief, actions, ...section }) => {
  const { groups } = await getGlobal<ServiceGroups>('services')
  return (
    <Section {...section}>
      <div className={brief ? 'services-brief' : 'services'}>
        {groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i.label}>
                  {!brief && (
                    <svg aria-hidden="true" height="56" width="56">
                      <use href={`/servicii.svg#${i.icon}`} />
                    </svg>
                  )}
                  <span>
                    {joined(i.label)}
                    {i.note && <small>{joined(i.note)}</small>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Buttons actions={actions} />
    </Section>
  )
}
