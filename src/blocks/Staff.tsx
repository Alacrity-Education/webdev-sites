import React from 'react'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Media, Staff } from '@/types'
import { Missing, Section, type SectionProps, Source } from './Section'

/** Names and titles exactly as the laboratory publishes them. `of` names the department in staff.json. */
export const StaffBlock: React.FC<SectionProps & { of: string; image?: Media }> = async ({ of, image, ...section }) => {
  const all = await getGlobal<Staff>('staff')
  const { people = [], note, source, updated } = all[of] ?? {}
  if (!people.length)
    return (
      <Section {...section}>
        <Missing>lista personalului.</Missing>
      </Section>
    )
  return (
    <Section {...section}>
      <div className={image ? 'split split-top' : undefined}>
        <ul className={image ? 'people' : 'people people-wide'}>
          {people.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              {p.role && <span>{p.role}</span>}
            </li>
          ))}
        </ul>
        {image && <Picture className="cutout" media={image} />}
      </div>
      {note && <p className="after">{note}</p>}
      {source && updated && (
        <Source>
          Listă din {updated}.
        </Source>
      )}
    </Section>
  )
}
