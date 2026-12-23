import React from 'react'
import { Md } from '@/components/Md'

export type Fact = { label: string; value: string }

/** Labels and values. A value that starts with "De completat" is marked as missing. */
export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        {f.value.split('\n').map((line) => (
          <dd className={line.startsWith('De completat') ? 'todo' : undefined} key={line}>
            <span>
              <Md>{line}</Md>
            </span>
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
