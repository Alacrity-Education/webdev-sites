import React from 'react'
import { joined, Md } from '@/components/Md'

export type Fact = { label: string; value: string }

/** Labels and values. A value with several lines (\n) shows one per line. */
export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{joined(f.label)}</dt>
        <dd>
          {f.value.split('\n').map((line) => (
            <span key={line}>
              <Md>{line}</Md>
            </span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
)
