import React from 'react'
import { Md } from '@/components/Md'
import { ui } from '@/i18n'
import type { WithLang } from '@/types'

/** What the firm still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<WithLang & { items: string[] }> = ({ items, lang }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>{ui[lang].missing}</strong>
      <ul>
        {items.map((i) => (
          <li key={i}>
            <Md lang={lang}>{i}</Md>
          </li>
        ))}
      </ul>
    </aside>
  </div>
)
