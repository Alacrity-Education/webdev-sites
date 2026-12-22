import React from 'react'
import { Md } from '@/components/Md'
import type { Lang } from '@/types'

/** Where the text of a page comes from and how old it is, with links to more. */
export const Source: React.FC<{ lang: Lang; text: string }> = ({ lang, text }) => (
  <p className="wrap source">
    <Md lang={lang}>{text}</Md>
  </p>
)
