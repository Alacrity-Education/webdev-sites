import React from 'react'
import { Picture } from '@/components/Picture'
import { getGlobal, hasEquipment } from '@/data/site'
import type { Equipment, Media } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

/** `of` names the department in equipment.json. */
export const EquipmentBlock: React.FC<SectionProps & { of: string; image?: Media }> = async ({ of, image, ...section }) => {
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
      <div className={image ? 'beside' : undefined}>
        <div className="device-groups">
          {groups.filter((g) => g.items.length).map((g, i) => (
            <div className="device-group" key={g.name ?? i}>
              {g.name && <H>{g.name}</H>}
              {g.items.some((d) => d.text) ? (
                <dl className="devices">
                  {g.items.map((d) => (
                    <div key={d.name}>
                      <dt>{d.name}</dt>
                      <dd>{d.text}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <ul className="rows rows-one">
                  {g.items.map((d) => (
                    <li key={d.name}>{d.name}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        {image && <Picture className="cutout" media={image} />}
      </div>
    </Section>
  )
}
