import React from 'react'
import { t } from '@/strings'
import type { Lang } from '@/types'
import { Section, type SectionProps, Source } from './Section'

type Kind = 'panel' | 'wool' | 'log' | 'gypsum' | 'frame' | 'osb' | 'foam'
type Layer = { kind: Kind; mm?: number; text: string }

const FILL: Record<Kind, string> = { panel: '#c98f50', wool: '#f3e6b8', log: '#dba869', gypsum: '#cfc8c4', frame: '#f3e6b8', osb: '#a8703f', foam: '#ffffff' }
const H = 108

/** One wall cut through, inside on the left, every layer at the same scale. */
const Cut: React.FC<{ layers: Layer[] }> = ({ layers }) => {
  let x = 1
  const parts = layers.map((l, i) => {
    const w = (l.mm ?? 12) * 0.72
    const at = x
    x += w
    let marks = ''
    if (l.kind === 'log') marks = [27, 54, 81].map((y) => `M${at} ${y}h${w / 2 - 4}v-5h8v5h${w / 2 - 4}`).join('')
    if (l.kind === 'wool' || l.kind === 'frame')
      marks = `M${at} 2` + Array.from({ length: 9 }, (_, j) => `L${j % 2 ? at : at + w} ${8 + j * 12}`).join('')
    if (l.kind === 'foam') marks = [18, 36, 54, 72, 90].map((y) => `M${at + 8} ${y}h${w - 16}`).join('')
    return (
      <g key={i}>
        <rect fill={FILL[l.kind]} height={H} width={w} x={at} y="1" />
        {l.kind === 'frame' && <path d={`M${at} 1h${w}v14h${-w}zM${at} 95h${w}v14h${-w}z`} fill="#8a5a35" />}
        <path d={marks} fill="none" stroke="#8a5a35" strokeWidth="1.2" strokeDasharray={l.kind === 'foam' ? '2 5' : undefined} />
        <rect fill="none" height={H} stroke="#493431" strokeWidth="1.5" width={w} x={at} y="1" />
      </g>
    )
  })
  return (
    <svg aria-hidden="true" height={H + 2} viewBox={`0 0 ${x + 1} ${H + 2}`} width={x + 1}>
      {parts}
    </svg>
  )
}

export const Walls: React.FC<SectionProps & { items: { name: string; layers: Layer[] }[]; source?: string }> = ({ items, source, ...section }) => {
  const s = t(section.lang as Lang)
  return (
    <Section {...section}>
      <ul className="walls">
        {items.map((w) => (
          <li key={w.name}>
            <h3>{w.name}</h3>
            <div className="cut">
              <Cut layers={w.layers} />
              <p>
                <span>{s.inside}</span> <span>{s.outside}</span>
              </p>
            </div>
            <ol>
              {w.layers.map((l, i) => (
                <li key={i}>{l.text}</li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
      <Source lang={section.lang}>{source}</Source>
    </Section>
  )
}
