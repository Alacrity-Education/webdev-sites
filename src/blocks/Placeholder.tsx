import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'

export const Missing: React.FC<{ title: string; text: string; lang: Lang }> = ({ title, text, lang }) => (
  <aside className="placeholder">
    <strong>
      {lang === 'ro' ? 'De completat' : 'To be supplied'}: {title}
    </strong>
    <p>
      <Md>{text}</Md>
    </p>
  </aside>
)

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string; lang: Lang }> = (props) => (
  <div className="wrap placeholder-wrap">
    <Missing {...props} />
  </div>
)
