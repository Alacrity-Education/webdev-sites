import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'

/** One thing to know before reading on, such as the age of the prices. */
export const Notice: React.FC<{ text: string; actions?: Action[] }> = ({ text, actions }) => (
  <div className="wrap notice-wrap">
    <div className="notice">
      <p>
        <Md>{text}</Md>
      </p>
      <Buttons actions={actions} />
    </div>
  </div>
)
