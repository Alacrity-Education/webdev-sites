import React from 'react'
import { getFirm } from '@/data/site'
import type { Lang } from '@/i18n'
import { tel } from '@/utilities/phone'

/** `short`: only the first two numbers, the general ones. */
export const Phones: React.FC<{ lang: Lang; short?: boolean }> = async ({ lang, short }) => (
  <ul className="phones">
    {(await getFirm()).phones.slice(0, short ? 2 : undefined).map((p) => (
      <li key={p.number}>
        <a href={tel(p.number)}>{lang === 'en' ? p.number.replace(/^0/, '+40 ') : p.number}</a> <span>{p.what[lang]}</span>
      </li>
    ))}
  </ul>
)
