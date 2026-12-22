import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { getGlobal, getLab } from '@/data/site'
import type { Equipment, Media } from '@/types'
import { Section, type SectionProps, Source } from './Section'

/** `of` names the department in equipment.json. */
export const EquipmentBlock: React.FC<SectionProps & { of: string; image?: Media }> = async ({ of, image, ...section }) => {
  const [all, { checked }] = await Promise.all([getGlobal<Equipment>('equipment'), getLab()])
  const { groups, source } = all[of]!
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className={image ? 'beside' : undefined}>
        <div>
          {groups.map((g, i) => (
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
        {image && <Picture className="cutout" media={image} />}
      </div>
      <Source>
        Lista de pe <A href={source}>pagina oficială</A>, citită la {checked}.
      </Source>
    </Section>
  )
}
