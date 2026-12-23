import React from 'react'
import { Md } from '@/components/Md'

/** Figures the company publishes, always with a note on where they come from. */
export const Figures: React.FC<{ items: { value: string; label: string }[]; note: string }> = ({ items, note }) => (
  <section className="band">
    <div className="wrap">
      <h2 className="sr">În cifre</h2>
      <ul className="figures">
        {items.map((i) => (
          <li key={i.label}>
            <strong>{i.value}</strong> {i.label}
          </li>
        ))}
      </ul>
      <p className="figures-note">
        <Md>{note}</Md>
      </p>
    </div>
  </section>
)
