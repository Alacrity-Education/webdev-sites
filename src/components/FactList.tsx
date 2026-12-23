import React from 'react'
import { Md } from '@/components/Md'

export type Fact = { id?: string; label: string; value: string }

/** Labels and values. A value with several lines (\n) shows one per line. An `id` makes the row a link target. */
export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div id={f.id} key={f.label}>
        <dt>
          <Md>{f.label}</Md>
        </dt>
        {f.value.split('\n').map((line) => (
          <dd key={line}>
            <Md>{line}</Md>
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
