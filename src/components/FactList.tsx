import React from 'react'
import { Md } from '@/components/Md'

export type Fact = { label: string; value: string }

/** Labels and values. A value with several lines (\n) shows one per line. */
export const FactList: React.FC<{ items: Fact[]; row?: boolean }> = ({ items, row }) => (
  <dl className={row ? 'facts facts-row' : 'facts'}>
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        {f.value.split('\n').map((line, i) => (
          <dd key={i}>
            <Md>{line}</Md>
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
