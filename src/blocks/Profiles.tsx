import React from 'react'
import { C } from '@/drawings/patterns'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Cross-sections of profiles. Those with a published size are drawn to one scale; the light beams have no
 *  single size, so they share a height. Widths are in rem, so the names under them stay readable on phones. */
type Shape = 'gutter' | 'gutter-box' | 'pipe' | 'z' | 'c' | 'u' | 'sigma' | 'omega'
type Item = { shape: Shape; size?: number; name: string; note?: string }

const BEAMS: Partial<Record<Shape, string>> = {
  z: 'M8 20V6h34v88h34V80',
  c: 'M66 22V6H22v88h44V78',
  u: 'M66 6H22v88h44',
  sigma: 'M66 20V6H20v24l14 12v16L20 70v24h46V80',
  omega: 'M4 92h18V8h40v84h18',
}

const Profile: React.FC<Item> = ({ shape, size = 100 }) => {
  const beam = BEAMS[shape]
  if (beam)
    return (
      <svg aria-hidden="true" style={{ width: '5rem' }} viewBox="0 0 84 100">
        <path d={beam} fill="none" stroke={C.green} strokeLinejoin="round" strokeWidth={6} />
      </svg>
    )
  const t = 6
  const h = shape === 'pipe' ? size : shape === 'gutter' ? size / 2 + 8 : size * 0.6
  const r = size / 2 - t / 2
  return (
    <svg aria-hidden="true" style={{ width: `${size * 0.052}rem` }} viewBox={`0 0 ${size} ${h}`}>
      {shape === 'pipe' && <circle cx={size / 2} cy={size / 2} fill="#fff" r={r} stroke={C.green} strokeWidth={t} />}
      {shape === 'gutter' && <path d={`M${t / 2} 0V8a${r} ${r - 2} 0 0 0 ${2 * r} 0V0`} fill="#fff" stroke={C.green} strokeWidth={t} />}
      {shape === 'gutter-box' && <path d={`M${t / 2} 0V${h - t / 2}H${size - t / 2}V0`} fill="#fff" stroke={C.green} strokeWidth={t} />}
    </svg>
  )
}

export const Profiles: React.FC<SectionProps & { groups: { name?: string; items: Item[] }[]; after?: string[] }> = ({ groups, after, ...section }) => (
  <Section {...section}>
    <div className="profile-groups">
      {groups.map((g, i) => (
        <div key={g.name ?? i}>
          {g.name && <h3>{joined(g.name)}</h3>}
          <ul className="profiles">
            {g.items.map((p) => (
              <li key={p.name}>
                <Profile {...p} />
                <strong>{joined(p.name)}</strong>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
