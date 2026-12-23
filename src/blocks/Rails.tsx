import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Dimensions in mm, as on the company's drawings. */
type Rail = { name: string; head: number; web: number; height: number; foot: number; base: number }

/** Outline of one rail from its published dimensions; radii and the depth of the head are approximate. */
const outline = ({ head, web, height, foot, base }: Rail) => {
  const h = head / 2, w = web / 2, f = foot / 2, b = base / 2
  const top = -height, under = top + height * 0.38, neck = under + height * 0.09
  const toe = -height * 0.15, heel = -height * 0.2, waist = -height * 0.29
  return (
    `M${-h} ${top + 5}Q${-h} ${top + 1} ${-h + 5} ${top + 0.6}Q0 ${top - 0.6} ${h - 5} ${top + 0.6}Q${h} ${top + 1} ${h} ${top + 5}` +
    `V${under - 2}Q${h} ${under} ${h - 3} ${under + 1}L${w + 3} ${neck - 1}Q${w} ${neck} ${w} ${neck + 3}V${waist - 3}Q${w} ${waist} ${w + 3} ${waist + 1}` +
    `L${f} ${heel}L${b - 4} ${toe}Q${b} ${toe} ${b} ${toe + 4}V-1Q${b} 0 ${b - 1} 0H${-b + 1}Q${-b} 0 ${-b} -1V${toe + 4}Q${-b} ${toe} ${-b + 4} ${toe}` +
    `L${-f} ${heel}L${-w - 3} ${waist + 1}Q${-w} ${waist} ${-w} ${waist - 3}V${neck + 3}Q${-w} ${neck} ${-w - 3} ${neck - 1}L${-h + 3} ${under + 1}Q${-h} ${under} ${-h} ${under - 2}Z`
  )
}

/** The six profiles at one scale, with head width, height and base width. */
export const Rails: React.FC<SectionProps & { items: Rail[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="rails">
      {items.map((r) => (
        <li key={r.name}>
          <svg aria-label={`${r.name}: cap ${r.head} mm, înălțime ${r.height} mm, talpă ${r.base} mm`} role="img" viewBox="-114 -128 268 158">
            <path className="r-shape" d={outline(r)} />
            <g className="r-dim">
              <path d={`M${-r.head / 2} ${-r.height - 4}v-8M${r.head / 2} ${-r.height - 4}v-8M${-r.head / 2} ${-r.height - 9}h${r.head}`} />
              <path d={`M${-r.base / 2} 4v10M${r.base / 2} 4v10M${-r.base / 2} 10h${r.base}`} />
              <path d={`M${r.head / 2 + 4} ${-r.height}H124M${r.base / 2 + 4} 0H124M120 ${-r.height}V0`} />
            </g>
            <g className="r-num" textAnchor="middle">
              <text y={-r.height - 13}>{r.head}</text>
              <text y="25">{r.base}</text>
              <text textAnchor="start" x="126" y={-r.height / 2 + 4}>
                {r.height}
              </text>
            </g>
          </svg>
          <strong>{r.name}</strong>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
