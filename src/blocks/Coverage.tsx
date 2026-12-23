import React from 'react'
import { Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { Section, type SectionProps } from './Section'

type County = { code: string; name: string; x: number; y: number }

/** The counties the firm names, on a map of the country (borders: Natural Earth, public domain).
 *  x and y are the places of the plate codes in public/judete.svg. */
export const Coverage: React.FC<SectionProps & { text: string[] }> = async ({ text, ...section }) => {
  const { items } = await getGlobal<{ items: County[] }>('counties')
  return (
    <Section {...section}>
      <div className="coverage">
        <div className="prose">
          <Paragraphs text={text} />
          <ul className="counties">
            {items.map((c) => (
              <li key={c.code}>
                <span aria-hidden="true">{c.code}</span> {c.name}
              </li>
            ))}
          </ul>
        </div>
        <svg aria-label="Harta României cu cele nouă județe" className="map" role="img" viewBox="-3 -3 1006 710">
          <image height="710" href="/judete.svg" width="1006" x="-3" y="-3" />
          {items.map((c) => (
            <text key={c.code} x={c.x} y={c.y}>
              {c.code}
            </text>
          ))}
        </svg>
      </div>
    </Section>
  )
}
