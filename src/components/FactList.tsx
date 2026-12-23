import React from 'react'
import { Md } from '@/components/Md'

export type Fact = { label: string; value: string; /** Not published: shown as a marked gap instead of the value. */ missing?: string }

/** Labels and values. A value with several lines (\n) shows one per line. */
export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        {f.missing ? (
          <dd>
            <span className="missing">
              <Md>{f.missing}</Md>
            </span>
          </dd>
        ) : f.value.split('\n').map((line) => (
          <dd key={line}>
            <Md>{line}</Md>
          </dd>
        ))}
      </div>
    ))}
  </dl>
)
