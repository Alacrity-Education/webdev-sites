import React from 'react'
import { Md } from '@/components/Md'

/** The three things somebody who orders lunch needs first. */
export const Strip: React.FC<{ items: { label: string; value: string }[]; note?: string }> = ({ items, note }) => (
  <section aria-label="Comenzi delivery" className="wrap strip">
    <dl>
      {items.map((i) => (
        <div key={i.label}>
          <dt>{i.label}</dt>
          <dd>
            <Md>{i.value}</Md>
          </dd>
        </div>
      ))}
    </dl>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </section>
)
