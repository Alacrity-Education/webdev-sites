import React from 'react'
import { STRINGS } from '@/strings'
import type { Lang } from '@/types'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ items: { title: string; text: string }[]; lang: Lang }> = ({ items, lang }) => (
  <div className="wrap placeholders">
    {items.map((i) => (
      <aside className="placeholder" key={i.title}>
        <strong>
          {STRINGS[lang].toSupply}: {i.title}
        </strong>
        <p>{i.text}</p>
      </aside>
    ))}
  </div>
)
