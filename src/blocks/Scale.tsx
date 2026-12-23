import React from 'react'
import { A, joined } from '@/components/Md'
import { STRINGS } from '@/utilities/strings'
import { Section, type SectionProps } from './Section'

/** `w` and `h` are the published overall width and height, in metres. */
type Item = { title: string; w: number; h: number; mass?: string; size: string; href?: string }

const Person: React.FC = () => (
  <svg aria-hidden="true" className="person" viewBox="0 0 60 175">
    <circle cx="30" cy="13" r="12" />
    <path d="M17 29h26a9 9 0 0 1 9 9v52h-8V48h-2v127H32v-70h-4v70H18V48h-2v42H8V38a9 9 0 0 1 9-9z" />
  </svg>
)

/** Boxes drawn at one scale from the published sizes, each with a person beside it.
 *  `metre` is the length of a metre in pixels, on wide screens and on phones. */
export const Scale: React.FC<SectionProps & { items: Item[]; metre: [number, number] }> = ({ items, metre, intro, ...section }) => {
  const s = STRINGS[section.lang]
  return (
    <Section {...section} intro={[...(intro ?? []), s.scaleNote]}>
      <ul className="scale" style={{ '--m-wide': metre[0], '--m-phone': metre[1] } as React.CSSProperties}>
        {items.map((i) => (
          <li key={i.title}>
            <div className="scale-draw">
              <Person />
              <div className="scale-box" style={{ '--w': i.w, '--h': i.h } as React.CSSProperties}>
                {i.mass && <span>{joined(i.mass)}</span>}
              </div>
            </div>
            <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
            <p>{joined(i.size)}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
