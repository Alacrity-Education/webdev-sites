import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'

/** The works before and after this one in the portfolio. */
export const Pager: React.FC<{ prev: Action; next: Action }> = ({ prev, next }) => (
  <nav aria-label="Alte lucrări" className="wrap pager">
    <A href={prev.href}>
      <span>Lucrarea anterioară</span>
      <strong>{prev.label}</strong>
    </A>
    <A href={next.href}>
      <span>Lucrarea următoare</span>
      <strong>{next.label}</strong>
    </A>
  </nav>
)
