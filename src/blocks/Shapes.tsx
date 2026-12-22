import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Outlines seen from above, 1 unit = 1 cm, so all of them are to the same scale. The sizes are those of the model named below each one. */
const OUTLINES: Record<string, { w: number; h: number; d: string }> = {
  dreapta: { w: 170, h: 75, d: 'M4 0H166A4 4 0 0 1 170 4V71A4 4 0 0 1 166 75H4A4 4 0 0 1 0 71V4A4 4 0 0 1 4 0Z' },
  semirotunda: { w: 170, h: 85, d: 'M4 0H166A4 4 0 0 1 170 4V70Q85 100 0 70V4A4 4 0 0 1 4 0Z' },
  asimetrica: { w: 170, h: 120, d: 'M4 0H166A4 4 0 0 1 170 4V52C170 78 122 120 72 120H4A4 4 0 0 1 0 116V4A4 4 0 0 1 4 0Z' },
  simetrica: { w: 150, h: 150, d: 'M4 0H146A4 4 0 0 1 150 4V58C150 116 116 150 58 150H4A4 4 0 0 1 0 146V4A4 4 0 0 1 4 0Z' },
  rotunda: { w: 180, h: 180, d: 'M0 90A90 90 0 1 1 180 90A90 90 0 1 1 0 90Z' },
  ovala: { w: 185, h: 90, d: 'M45 0H140A45 45 0 0 1 140 90H45A45 45 0 0 1 45 0Z' },
}

type Item = { shape: string; label: string; href: string; example: string; size: string }

/** Choose a bathtub by its outline: how much of the floor it takes. */
export const Shapes: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="shapes">
      {items.map((i) => {
        const o = OUTLINES[i.shape]
        if (!o) throw new Error(`content/pages: unknown shape "${i.shape}"`)
        return (
          <li key={i.shape}>
            <A href={i.href}>
              <svg aria-hidden="true" viewBox="0 0 190 184">
                <g transform={`translate(${(190 - o.w) / 2} ${182 - o.h})`}>
                  <path className="rim" d={o.d} />
                  <path className="water" d={o.d} transform={`translate(${o.w * 0.09} ${o.h * 0.09}) scale(.82)`} />
                </g>
              </svg>
              <strong>{joined(i.label)}</strong>
            </A>
            <span>
              {i.example}
              <br />
              {joined(i.size)}
            </span>
          </li>
        )
      })}
    </ul>
  </Section>
)
