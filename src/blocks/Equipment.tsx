import React from 'react'
import { getGlobal, hasEquipment } from '@/data/site'
import type { Equipment } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

/** `of` names the department in equipment.json. */
export const EquipmentBlock: React.FC<SectionProps & { of: string }> = async ({ of, ...section }) => {
  const all = await getGlobal<Equipment>('equipment')
  const { groups = [] } = all[of] ?? {}
  if (!hasEquipment(all, of))
    return (
      <Section {...section}>
        <Missing>lista aparatelor.</Missing>
      </Section>
    )
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div>
          {groups.filter((g) => g.items.length).map((g, i) => (
            <div className="device-group" key={g.name ?? i}>
              {g.name && <H>{g.name}</H>}
              <dl className="devices">
                {g.items.map((d) => (
                  <div key={d.name}>
                    <dt>{d.name}</dt>
                    <dd>{d.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
      </div>
    </Section>
  )
}
