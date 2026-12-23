import React from 'react'
import { Picture } from '@/components/Picture'
import { getGlobal } from '@/data/site'
import type { Device } from '@/types'
import { Section, type SectionProps } from './Section'

export const Equipment: React.FC<SectionProps> = async (section) => {
  const { items } = await getGlobal<{ items: Device[] }>('equipment')
  return (
    <Section {...section}>
      <ul className="devices">
        {items.map((d) => (
          <li id={d.id} key={d.id}>
            <div className="device-photo">{d.image && <Picture media={d.image} />}</div>
            <div className="stack">
              <h2>{d.name}</h2>
              <p>
                <strong>{d.kind}</strong>
                {d.maker && <span className="line">Producător: {d.maker}</span>}
              </p>
              {d.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
