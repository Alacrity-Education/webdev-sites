import React from 'react'
import type { Lang } from '@/i18n'
import { tel, written } from '@/utilities/phone'

export const Phones: React.FC<{ numbers: string[]; lang: Lang }> = ({ numbers, lang }) => (
  <ul className="phones">
    {numbers.map((n) => (
      <li key={n}>
        <a href={tel(n)}>{written(n, lang)}</a>
      </li>
    ))}
  </ul>
)
