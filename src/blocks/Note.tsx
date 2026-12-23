import React from 'react'
import { Md } from '@/components/Md'

/** One line under the title: from when the information is, and the number to call. */
export const Note: React.FC<{ text: string }> = ({ text }) => (
  <div className="wrap">
    <p className="note">
      <Md>{text}</Md>
    </p>
  </div>
)
