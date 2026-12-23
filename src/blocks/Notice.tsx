import React from 'react'
import type { Lang } from '@/types'
import { joined, Md } from '@/components/Md'

/** Something the visitor must know before reading on. */
export const Notice: React.FC<{ title: string; text: string; lang?: Lang }> = ({ title, text, lang }) => (
  <div className="wrap notice-wrap">
    <section className="notice">
      <h2>{joined(title)}</h2>
      <p>
        <Md lang={lang}>{text}</Md>
      </p>
    </section>
  </div>
)
