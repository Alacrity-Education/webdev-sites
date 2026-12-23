import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Sort = { name: string; size: string; /** Largest stone of the sort, for the drawing. */ max: number }

/** Outline of a broken stone, 100 units across. */
const STONE = '16,14 56,0 94,26 100,68 70,100 22,94 0,54'

/** Quarry products, each with a stone drawn to the same scale, so the sorts can be compared at a glance. */
export const Sorts: React.FC<SectionProps & { items: Sort[]; caption: string }> = ({ items, caption, title, id, text }) => (
  <Section id={id} text={text} title={title}>
    <ul className="sorts">
      {items.map((s) => {
        const d = s.max * 1.25
        return (
          <li key={s.name + s.size}>
            <svg aria-hidden="true" height={d} viewBox="0 0 100 100" width={d}>
              <polygon points={STONE} />
            </svg>
            <strong>{joined(s.size)}</strong>
            <span>{s.name}</span>
          </li>
        )
      })}
    </ul>
    <p className="small">{caption}</p>
  </Section>
)
