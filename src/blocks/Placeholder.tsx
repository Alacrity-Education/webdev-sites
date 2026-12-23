import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'
import { STRINGS } from '@/utilities/strings'

/** Something the company still has to supply. Marked so nobody takes it for content. */
export const Placeholder: React.FC<{ title: string; text: string; lang: Lang }> = ({ title, text, lang }) => (
  <div className="wrap placeholder-wrap">
    <aside className="placeholder">
      <strong>
        {STRINGS[lang].todo}: {title}
      </strong>
      <p>
        <Md>{text}</Md>
      </p>
    </aside>
  </div>
)
