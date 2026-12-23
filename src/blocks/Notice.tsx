import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action } from '@/types'

/** One line under the first screen, with one link. */
export const Notice: React.FC<{ text: string; action: Action }> = ({ text, action }) => (
  <section className="notice">
    <div className="wrap">
      <p>
        <Md>{text}</Md>
      </p>
      <A href={action.href}>{action.label}</A>
    </div>
  </section>
)
