import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'

/** A clearly marked gap that the company has to fill. */
export const Placeholder: React.FC<{ lang: Lang; title: string; text: string }> = ({ lang, title, text }) => (
  <div className="wrap placeholder-wrap">
    <div className="placeholder">
      <p>
        <strong>
          {lang === 'ro' ? 'De completat' : 'To be completed'}: {title}
        </strong>
      </p>
      <p>
        <Md>{text}</Md>
      </p>
    </div>
  </div>
)
