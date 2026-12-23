import React from 'react'
import { Parts } from '@/components/Parts'
import { T } from '@/components/strings'
import { getFamily } from '@/data/site'
import type { Family, Lang } from '@/types'
import { Section, type SectionProps } from './Section'

/** Every part of one family. Long families are folded by belt profile or bearing series. */
export const StockList: React.FC<SectionProps & { family: Family }> = ({ family, ...section }) => {
  const lang = section.lang as Lang
  const t = T[lang]
  const groups = getFamily(family)
  return (
    <Section {...section}>
      {groups.length === 1 ? (
        <Parts items={groups[0]!.items} lang={lang} />
      ) : (
        <div className="folds">
          {groups.map(({ g, items }) => (
            <details key={g}>
              <summary>
                <b>{g === 'alt' ? t.other : g === 'w' ? t.widths : family === 'rulmenti' ? t.series(g) : g}</b>
                <span>{t.count(items.length).replace(/^./, (c) => c.toUpperCase())}</span>
              </summary>
              <Parts items={items} lang={lang} />
            </details>
          ))}
        </div>
      )}
    </Section>
  )
}
