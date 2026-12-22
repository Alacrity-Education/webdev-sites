import React from 'react'
import { joined } from '@/components/Md'
import { T } from '@/i18n'
import type { Lang } from '@/types'

/** Something the company does not publish and still has to supply. */
export const Placeholder: React.FC<{ lang: Lang; title: string; text: string }> = ({ lang, title, text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>
        {T[lang].missing}: {title}
      </strong>
      <br />
      {joined(text)}
    </p>
  </div>
)
