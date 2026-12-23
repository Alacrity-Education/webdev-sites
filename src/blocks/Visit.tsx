import React from 'react'
import type { Fact } from '@/components/FactList'
import { Md } from '@/components/Md'

/** Address, phone and hours in one row under the first photo. */
export const Visit: React.FC<{ items: Fact[] }> = ({ items }) => (
  <section aria-label="Adresă, telefon și program" className="wrap">
    <dl className="visit">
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
  </section>
)
