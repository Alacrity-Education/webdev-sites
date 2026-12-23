import React from 'react'
import type { Fact } from '@/types'

/** Label and value pairs. A detail the company still has to supply is marked, never guessed. */
export const Facts: React.FC<{ facts: Fact[]; todo: string }> = ({ facts, todo }) => (
  <dl className="facts">
    {facts.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>
          {f.value}
          {f.todo && <span className="todo">{todo}</span>}
        </dd>
      </div>
    ))}
  </dl>
)
