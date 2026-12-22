import React from 'react'
import { A } from '@/components/Md'
import { getGlobal, getLab, hasEquipment } from '@/data/site'
import type { Equipment } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

/** `of` names the department in equipment.json. */
export const EquipmentBlock: React.FC<SectionProps & { of: string }> = async ({ of, ...section }) => {
  const [all, { checked }] = await Promise.all([getGlobal<Equipment>('equipment'), getLab()])
  const { groups = [], source } = all[of] ?? {}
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
      {source && (
        <Source>
          Lista de pe <A href={source}>pagina oficială</A>, citită la {checked}.
        </Source>
      )}
    </Section>
  )
}
