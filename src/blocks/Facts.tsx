import React from 'react'
import { Md } from '@/components/Md'

/** Labels and values. A value with several lines (\n) shows one per line. */
export const Facts: React.FC<{ items: { label: string; value: string }[] }> = ({ items }) => (
  <div className="band">
    <dl className="wrap facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          {f.value.split('\n').map((line) => (
            <dd key={line}>
              <Md>{line}</Md>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  </div>
)
