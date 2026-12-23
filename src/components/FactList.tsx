import React from 'react'
import { Md } from './Md'

export type Fact = { label: string; value: string }

/** Label and value rows. A line break in `value` starts a new line. */
export const FactList: React.FC<{ items: Fact[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>
          {f.value.split('\n').map((l, i) => (
            <p key={i}>
              <Md>{l}</Md>
            </p>
          ))}
        </dd>
      </div>
    ))}
  </dl>
)
