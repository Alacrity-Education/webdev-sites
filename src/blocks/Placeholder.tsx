import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ lang: Lang; title: string; text: string }> = ({ lang, title, text }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>
        {lang === 'ro' ? 'De completat' : 'To be supplied'}: {title}
      </strong>
      <p>
        <Md lang={lang}>{text}</Md>
      </p>
    </aside>
  </div>
)
