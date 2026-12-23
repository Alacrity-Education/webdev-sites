import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'

export type Fact = { label: string; value: string }

/** Labels and values. A value with several lines (\n) shows one per line. */
export const FactList: React.FC<{ items: Fact[]; lang: Lang }> = ({ items, lang }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        {f.value.split('\n').map((line, i) => (
          <dd key={i}>
            <Md lang={lang}>{line}</Md>
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
