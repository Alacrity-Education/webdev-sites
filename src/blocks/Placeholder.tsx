import React from 'react'
import type { Lang } from '@/types'
import { Md } from '@/components/Md'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string; lang?: Lang }> = ({ title, text, lang }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>{lang === 'en' ? 'To be supplied' : 'De completat'}: {title}</strong>
      <p>
        <Md lang={lang}>{text}</Md>
      </p>
    </aside>
  </div>
)
