import React from 'react'
import { Section, type SectionProps } from './Section'

/** Bottle sizes, drawn in proportion to their volume, with the number of pieces in a box. */
export const Sizes: React.FC<SectionProps & { items: { ml: number; box: number }[] }> = ({ items, ...section }) => {
  const largest = Math.max(...items.map((i) => i.ml))
  return (
    <Section {...section}>
      <ul className="sizes">
        {items.map(({ ml, box }) => (
          <li key={ml}>
            <span className="bottle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" height={400} src="/desene/sticla.svg" style={{ height: `${Math.cbrt(ml / largest) * 100}%` }} width={200} />
            </span>
            <strong>{ml} ml</strong>
            <span>bax de {box} buc.</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
