import React from 'react'
import { type Lang, T } from '@/i18n'

/** Something the company still has to supply. */
export const Placeholder: React.FC<{ lang: Lang; title: string; text: string }> = ({ lang, title, text }) => (
  <div className="wrap placeholder-wrap">
    <p className="placeholder">
      <strong>
        {T[lang].missing} {title}
      </strong>{' '}
      {text}
    </p>
  </div>
)
