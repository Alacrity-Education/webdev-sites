import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Sort = { name: string; size: string; /** Largest stone of the sort, for the drawing. Without it, stones of several sizes. */ max?: number }

/** Outline of a broken stone, 100 units across. */
const STONE = '16,14 56,0 94,26 100,68 70,100 22,94 0,54'
/** Unsorted stone: a small, a middle and a large one. */
const MIXED = ['translate(0 56) scale(.44)', 'translate(38 38) scale(.62)', 'translate(16 14) scale(.3)']

/** Quarry products, each with a stone drawn to the same scale, so the sorts can be compared at a glance. */
export const Sorts: React.FC<SectionProps & { items: Sort[]; caption: string }> = ({ items, caption, title, id, text }) => (
  <Section id={id} text={text} title={title}>
    <ul className="sorts">
      {items.map((s) => {
        const d = (s.max ?? 64) * 1.25
        return (
          <li key={s.name + s.size}>
            <svg aria-hidden="true" height={d} viewBox="0 0 100 100" width={d}>
              {s.max ? (
                <polygon points={STONE} />
              ) : (
                MIXED.map((t) => <polygon key={t} points={STONE} transform={t} />)
              )}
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
