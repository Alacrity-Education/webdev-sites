import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** One figure per year, as columns from zero. A forecast is drawn as an outline. */
export const Chart: React.FC<SectionProps & { unit: string; items: { year: string; value: number; forecast?: boolean }[]; note?: string }> = ({
  unit,
  items,
  note,
  ...section
}) => {
  const max = Math.max(...items.map((i) => i.value))
  return (
    <Section {...section}>
      <ol className="chart">
        {items.map((i) => (
          <li className={i.forecast ? 'forecast' : undefined} key={i.year}>
            <span className="year">{i.year}</span>
            {i.forecast && <span className="tag">previziune</span>}
            <span className="column" style={{ height: `${(i.value / max) * 100}%` }}>
              <span className="value">
                {i.value}
                <span className="sr"> {unit}</span>
              </span>
            </span>
          </li>
        ))}
      </ol>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
